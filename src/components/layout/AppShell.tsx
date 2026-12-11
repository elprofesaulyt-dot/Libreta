import { useState, type ReactNode } from 'react';
import type { AppRoute, User } from '../../types/note';
import { Sidebar } from './Sidebar';
import { TopAppBar } from './TopAppBar';

interface AppShellProps {
  user: User;
  currentRoute: Extract<AppRoute, 'notes' | 'archive'>;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigate: (route: Extract<AppRoute, 'notes' | 'archive'>) => void;
  onLogout: () => void;
  children: ReactNode;
}

export function AppShell({
  user,
  currentRoute,
  searchQuery,
  onSearchChange,
  onNavigate,
  onLogout,
  children,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const searchPlaceholder =
    currentRoute === 'archive'
      ? 'Buscar en el archivo...'
      : 'Buscar en tus notas...';

  return (
    <div className="min-h-screen flex flex-col">
      <TopAppBar
        user={user}
        searchQuery={searchQuery}
        searchPlaceholder={searchPlaceholder}
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onSearchChange={onSearchChange}
        onNavigateHome={() => onNavigate('notes')}
        onLogout={onLogout}
      />

      <div className="flex-1 flex relative">
        <Sidebar
          currentRoute={currentRoute}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onNavigate={onNavigate}
        />

        <main className="flex-1 p-gutter-md md:p-gutter-lg lg:p-gutter-xl max-w-6xl mx-auto w-full flex flex-col gap-gutter-xl">
          {children}
        </main>
      </div>
    </div>
  );
}
