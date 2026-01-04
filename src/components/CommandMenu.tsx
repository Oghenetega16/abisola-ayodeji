"use client";
import * as React from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  User, 
  Mail, 
  type LucideIcon 
} from "lucide-react";

// Define the interface for the helper component props
interface CommandItemProps {
  children: React.ReactNode;
  icon: LucideIcon;
  onSelect: () => void;
}

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    // 1. Handle Keyboard Shortcut (Cmd + K)
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    // 2. Handle Custom Event from Navbar Button
    const openHandler = () => setOpen(true);
    document.addEventListener("open-cmd-k", openHandler);

    document.addEventListener("keydown", down);
    
    // Cleanup both listeners
    return () => {
      document.removeEventListener("keydown", down);
      document.removeEventListener("open-cmd-k", openHandler);
    };
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[20vh]">
      <Command className="w-full max-w-lg rounded-xl border border-white/10 bg-surface shadow-2xl overflow-hidden">
        <div className="flex items-center border-b border-white/5 px-3">
          <Command.Input 
            placeholder="Type a command or search..." 
            className="flex h-12 w-full bg-transparent px-3 text-sm text-white outline-none placeholder:text-secondary"
          />
        </div>
        <Command.List className="p-2 max-h-[300px] overflow-y-auto">
          <Command.Empty className="py-6 text-center text-sm text-secondary">
            No results found.
          </Command.Empty>

          <Command.Group heading="Navigation" className="text-xs font-bold text-secondary px-2 py-1.5 mb-2">
            <CommandItem 
              icon={LayoutDashboard} 
              onSelect={() => runCommand(() => router.push("/#projects"))}
            >
              Projects
            </CommandItem>
            <CommandItem 
              icon={User} 
              onSelect={() => runCommand(() => router.push("/#about"))}
            >
              About Me
            </CommandItem>
            <CommandItem 
              icon={FileText} 
              onSelect={() => runCommand(() => router.push("/#resume"))}
            >
              Resume / Timeline
            </CommandItem>
            <CommandItem 
              icon={Mail} 
              onSelect={() => runCommand(() => router.push("/#contact"))}
            >
              Contact
            </CommandItem>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}

// Helper component with strict typing
function CommandItem({ children, icon: Icon, onSelect }: CommandItemProps) {
  return (
    <Command.Item 
      onSelect={onSelect}
      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-200 aria-selected:bg-primary/20 aria-selected:text-primary cursor-pointer transition-colors"
    >
      <Icon className="h-4 w-4" />
      {children}
    </Command.Item>
  );
}