import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Welcome } from "@/components/welcome";
import { Workspace } from "@/components/workspace";
import { authClient } from "@/lib/auth-client";
import { getAuth } from "@/lib/auth.server";

const getUserProfile = createServerFn({ method: "GET" }).handler(async () => {
  const session = await getAuth().api.getSession({ headers: getRequestHeaders() });
  if (!session) return null;
  const { name, image } = session.user;
  return { name, image: image ?? null };
});

export const Route = createFileRoute("/")({
  loader: () => getUserProfile(),
  validateSearch: (search) => ({
    error: typeof search.error === "string" ? search.error : undefined,
  }),
  headers: () => ({ "Cache-Control": "private, no-store" }),
  component: Home,
});

function Home() {
  const user = Route.useLoaderData();
  const { error } = Route.useSearch();

  if (user) return <Workspace user={user} />;

  return (
    <Welcome>
      <div className="flex max-w-[304px] flex-col gap-2.5">
        <h1 className="text-[40px]/12 font-[650] tracking-[-0.045em]">Iron Giant</h1>
        <p className="text-[17px]/[26px] tracking-[-0.01em] text-muted-foreground">
          Give your coding agent a task and follow its progress in chat.
        </p>
      </div>
      <GoogleSignIn failed={Boolean(error)} />
    </Welcome>
  );
}

function GoogleSignIn({ failed }: { failed: boolean }) {
  const [status, setStatus] = useState(failed ? "error" : "idle");

  async function signIn() {
    setStatus("pending");
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        errorCallbackURL: "/",
      });
      if (error) setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-3">
      <Button
        className="h-12 min-w-56 cursor-pointer gap-3 rounded-[11px] border-0 bg-sign-in px-6 text-base font-[550] tracking-[-0.01em] text-on-sign-in hover:bg-sign-in/90"
        disabled={status === "pending"}
        onClick={() => void signIn()}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
          <path
            fill="var(--google-blue)"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
          />
          <path
            fill="var(--google-green)"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"
          />
          <path
            fill="var(--google-yellow)"
            d="M5.84 14.1a6.61 6.61 0 0 1 0-4.2V7.06H2.16a11.01 11.01 0 0 0 0 9.88l3.68-2.84Z"
          />
          <path
            fill="var(--google-red)"
            d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"
          />
        </svg>
        {status === "pending" ? "Redirecting…" : "Sign in with Google"}
      </Button>
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Sign-in failed. Please try again.
        </p>
      )}
    </div>
  );
}
