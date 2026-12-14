import { Popover } from "@base-ui/react/popover";
import { Tooltip } from "@base-ui/react/tooltip";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function SignOutPopover() {
  const [status, setStatus] = useState<"closed" | "confirm" | "pending" | "error">("closed");
  const cancel = useRef<HTMLButtonElement>(null);
  const open = status !== "closed";
  const pending = status === "pending";

  async function signOut() {
    setStatus("pending");
    try {
      const { error } = await authClient.signOut();
      if (error) {
        setStatus("error");
        return;
      }
      window.location.replace("/");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!pending) setStatus(nextOpen ? "confirm" : "closed");
      }}
    >
      <Tooltip.Root disabled={open}>
        <Tooltip.Trigger
          aria-label="Sign out"
          render={
            <Popover.Trigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11 cursor-pointer rounded-[9px] text-muted-foreground"
                />
              }
            />
          }
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
            <path
              d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M9 12h12m-5-5 5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side="top" sideOffset={6}>
            <Tooltip.Popup className="rounded-lg border bg-popover px-2.5 py-1.5 text-sm text-popover-foreground shadow-md">
              Sign out
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      <Popover.Portal>
        <Popover.Positioner side="top" align="end" sideOffset={8}>
          <Popover.Popup
            initialFocus={cancel}
            className="flex w-[244px] max-w-(--available-width) flex-col gap-4 rounded-[14px] border border-input bg-popover p-4 text-popover-foreground shadow-[0_8px_24px_#05080d66]"
          >
            <Popover.Title className="text-base/[22px] font-semibold tracking-[-0.015em]">
              Sign out of Iron Giant?
            </Popover.Title>
            {status === "error" && (
              <p role="alert" className="text-sm text-destructive">
                Sign-out failed. Please try again.
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Popover.Close
                ref={cancel}
                disabled={pending}
                render={
                  <Button
                    variant="ghost"
                    className="h-9 cursor-pointer rounded-[9px] border-0 px-3 text-body"
                  />
                }
              >
                Cancel
              </Popover.Close>
              <Button
                className="h-9 cursor-pointer rounded-[9px] border-0 px-[15px] font-[550]"
                disabled={pending}
                onClick={() => void signOut()}
              >
                {pending ? "Signing out…" : "Sign out"}
              </Button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
