import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Keyboard,
  Gamepad2,
  BarChart2,
  Settings,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from './ThemeToggle';

export type Page =
  | 'dashboard'
  | 'course'
  | 'review'
  | 'test'
  | 'games'
  | 'stats'
  | 'settings';

interface MainLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

interface NavItem {
  id: Page;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'course', label: 'Course', icon: BookOpen },
  { id: 'review', label: 'Review', icon: Keyboard },
  { id: 'test', label: 'Typing Test', icon: Keyboard },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'stats', label: 'Statistics', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const MainLayout = ({
  children,
  currentPage,
  onNavigate,
}: MainLayoutProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-slate-900 text-white border-r border-slate-800">
      <div className="p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-400">
            Veloci<span className="text-white">Type</span>
          </h1>
          <p className="text-xs text-slate-400">v2.0.0</p>
        </div>
        <ThemeToggle />
      </div>
      <nav className="flex-1 space-y-1 px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              setIsMobileOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
              currentPage === item.id
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </button>
        ))}
      </nav>
      {/* Footer Profile with Dynamic Name */}
      <div className="p-6 bg-slate-950 border-t border-slate-800">
        <p className="text-xs text-slate-500 text-center">
          Made with <span className="text-red-500 animate-pulse">♥</span> by{' '}
          <a
            href="https://www.linkedin.com/in/qurashiakeel/"
            className="text-emerald-400 font-medium underline"
          >
            Qurashi Akeel
          </a>
        </p>
      </div>
    </div>
  );

  // ... (Return statement remains exactly the same as before) ...
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      <aside className="hidden w-64 md:block">
        <SidebarContent />
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 md:hidden">
          <span className="font-bold text-lg dark:text-white">VelociType</span>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="dark:text-white">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="p-0 border-r-slate-800 bg-slate-900 text-white w-64"
              >
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6 md:p-10">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
};
