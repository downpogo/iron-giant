import type { ReactNode } from "react";
import { GiantAtNight } from "@/components/giant";

export function Welcome({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh min-w-0 flex-1 flex-col items-center justify-center gap-7 px-5 pt-8 pb-[62px] text-center">
      <GiantAtNight />
      {children}
    </main>
  );
}
