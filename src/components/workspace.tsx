import { Dialog } from "@base-ui/react/dialog";
import { useState } from "react";
import { GiantMark } from "@/components/giant";
import { NewTaskDialog } from "@/components/new-task-dialog";
import { Button } from "@/components/ui/button";
import { Welcome } from "@/components/welcome";

export function Workspace({ name }: { name: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);

  function openNewTask() {
    setMobileOpen(false);
    setNewTaskOpen(true);
  }

  return (
    <div className="flex">
      {collapsed ? (
        <div className="absolute top-5 left-4 hidden md:block">
          <SidebarToggle expanded={false} onClick={() => setCollapsed(false)} />
        </div>
      ) : (
        <aside className="sticky top-0 hidden h-dvh w-[306px] shrink-0 md:block">
          <TaskSidebar name={name} onCollapse={() => setCollapsed(true)} onNewTask={openNewTask} />
        </aside>
      )}

      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <div className="absolute top-5 left-4 md:hidden">
          <SidebarToggle expanded={false} onClick={() => setMobileOpen(true)} />
        </div>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 bg-scrim" />
          <Dialog.Popup
            aria-label="Task sidebar"
            className="fixed inset-y-0 left-0 w-[306px] max-w-full"
          >
            <TaskSidebar
              name={name}
              onCollapse={() => setMobileOpen(false)}
              onNewTask={openNewTask}
            />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <Welcome>
        <div className="flex flex-col gap-2.5">
          <h1 className="text-[clamp(24px,7vw,34px)]/tight font-semibold tracking-[-0.04em] text-balance sm:leading-[42px]">
            What should we work on?
          </h1>
          <p className="text-base tracking-[-0.005em] text-balance text-muted-foreground">
            Enter a repository URL and describe your task.
          </p>
        </div>
        <Button
          className="h-11 min-w-[129px] cursor-pointer gap-[9px] border-0 pr-[18px] pl-[15px] text-[15px]/[22px] font-semibold"
          onClick={openNewTask}
        >
          <PlusIcon strokeWidth={1.9} />
          New task
        </Button>
      </Welcome>
      <NewTaskDialog open={newTaskOpen} onOpenChange={setNewTaskOpen} />
    </div>
  );
}

type TaskSidebarProps = {
  name: string;
  onCollapse: () => void;
  onNewTask: () => void;
};

function TaskSidebar({ name, onCollapse, onNewTask }: TaskSidebarProps) {
  return (
    <div className="flex h-full flex-col overflow-y-auto border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <header className="flex h-18 shrink-0 items-center justify-between pr-[15.5px] pl-6">
        <div className="flex items-center gap-[11px] text-[21px]/[26px] font-[650] tracking-[-0.045em]">
          <GiantMark />
          Iron Giant
        </div>
        <SidebarToggle expanded onClick={onCollapse} />
      </header>
      <section className="flex flex-1 flex-col gap-1 px-3 py-4">
        <div className="flex h-[46px] items-center justify-between pr-1 pl-3">
          <h2 className="text-[15px]/5 font-[550] tracking-[-0.012em] text-muted-foreground">
            Tasks
          </h2>
          <Button
            aria-label="New task"
            variant="secondary"
            size="icon"
            className="cursor-pointer rounded-[9px] border-input"
            onClick={onNewTask}
          >
            <PlusIcon />
          </Button>
        </div>
        <p className="px-3 py-2.5 text-sm/[22px] text-subtle">No open tasks</p>
      </section>
      <footer className="flex h-[76px] shrink-0 items-center gap-3 border-t border-sidebar-border px-[22px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 18 18"
          className="size-9 shrink-0 rounded-full bg-(--giant-shade)"
        >
          <path d="M2 18v-2h2v-1h2v-1h6v1h2v1h2v2Z" fill="var(--avatar-shirt)" />
          <path d="M4 10V6h1V4h2V3h5v1h2v2h1v5h-2v2h-1v1H7v-1H6v-1H4z" fill="var(--avatar-hair)" />
          <path d="M7 7h4V6h1v1h1v5h-1v1H8v-1H7v-1H6V9h1z" fill="var(--avatar-face)" />
          <path d="M9 9h1v2H9zm3 0h1v2h-1z" fill="var(--avatar-hair)" />
        </svg>
        <span className="truncate text-[15px]/5 font-medium" title={name}>
          {name}
        </span>
      </footer>
    </div>
  );
}

function SidebarToggle({ expanded, onClick }: { expanded: boolean; onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={expanded ? "Collapse sidebar" : "Open sidebar"}
      aria-expanded={expanded}
      className="cursor-pointer text-muted-foreground aria-expanded:bg-transparent aria-expanded:text-muted-foreground aria-expanded:hover:bg-muted"
      onClick={onClick}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[19px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <rect x="2.5" y="4" width="19" height="16" rx="3" />
        <path d="M9 4v16" />
      </svg>
    </Button>
  );
}

function PlusIcon({ strokeWidth = 1.8 }: { strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px]">
      <path
        d="M10 3.5v13M3.5 10h13"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
