import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Link2, X } from "lucide-react";
import { useRef } from "react";
import { GiantMark } from "@/components/giant";
import { Button } from "@/components/ui/button";

type NewTaskDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NewTaskDialog({ open, onOpenChange }: NewTaskDialogProps) {
  const repository = useRef<HTMLInputElement>(null);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-scrim" />
        <Dialog.Popup
          initialFocus={repository}
          className="fixed top-1/2 left-1/2 flex max-h-[calc(100dvh-2rem)] w-[608px] max-w-[calc(100%-2rem)] -translate-1/2 flex-col gap-6 overflow-y-auto rounded-[20px] border border-input bg-popover p-5 text-[15px]/5 font-medium shadow-[0_24px_84px_var(--scrim)] sm:px-7 sm:pt-[26px] sm:pb-7"
        >
          <header className="flex items-center gap-3">
            <GiantMark size={29} />
            <Dialog.Title className="flex-1 text-[22px]/[30px] font-semibold tracking-[-0.035em]">
              New task
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close dialog"
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="-mr-[5px] cursor-pointer text-muted-foreground"
                />
              }
            >
              <X className="size-[22px]" strokeWidth={1.85} />
            </Dialog.Close>
          </header>
          <label className="flex flex-col gap-2.5">
            Repository URL
            <span className="flex h-12 items-center gap-3 rounded-lg border border-input bg-background px-3.5 focus-within:border-primary focus-within:ring-3 focus-within:ring-selected">
              <Link2
                aria-hidden="true"
                className="size-5 shrink-0 -rotate-45 text-muted-foreground"
              />
              <input
                ref={repository}
                type="url"
                placeholder="Paste a repository URL"
                className="min-w-0 flex-1 text-base font-normal tracking-[-0.008em] caret-primary outline-none placeholder:text-muted-foreground"
              />
            </span>
          </label>
          <label className="flex flex-col gap-2.5">
            First message
            <textarea
              placeholder="What should Iron Giant work on?"
              className="min-h-[142px] resize-y rounded-lg border border-input bg-background px-[15px] py-[13px] text-base font-normal tracking-[-0.008em] caret-primary outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-selected"
            />
          </label>
          <footer className="flex flex-wrap items-center justify-end gap-3">
            <Dialog.Description className="mr-auto text-sm font-normal text-muted-foreground">
              Task execution is not available yet.
            </Dialog.Description>
            <Dialog.Close
              render={
                <Button
                  variant="ghost"
                  className="h-11 cursor-pointer border-0 px-4 text-[15px] text-body"
                />
              }
            >
              Cancel
            </Dialog.Close>
            <Button disabled className="h-11 gap-3 border-0 px-[18px] text-[15px] font-semibold">
              Start task
              <ArrowRight className="size-[18px]" />
            </Button>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
