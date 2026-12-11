import type { AppRoute } from '../../types/note';

interface SidebarProps {
  currentRoute: Extract<AppRoute, 'notes' | 'archive'>;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: Extract<AppRoute, 'notes' | 'archive'>) => void;
}

export function Sidebar({
  currentRoute,
  isOpen,
  onClose,
  onNavigate,
}: SidebarProps) {
  const navItems: {
    route: Extract<AppRoute, 'notes' | 'archive'>;
    label: string;
    icon: string;
  }[] = [
    { route: 'notes', label: 'Notas', icon: 'lightbulb' },
    { route: 'archive', label: 'Archivo', icon: 'archive' },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-light-on-surface/40 z-30 md:hidden"
        />
      )}

      <aside
        aria-label="Navegación principal"
        className={`fixed md:static inset-y-0 left-0 z-40 w-60 bg-light-surface-container-lowest md:bg-transparent border-r border-light-outline-variant p-gutter-md transform transition-transform duration-surface-enter min-h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between md:hidden mb-gutter-md pb-gutter-sm border-b border-light-outline-variant">
          <span className="font-headline text-headline-md text-light-on-surface">
            Libreta
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-gutter-xs">
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
                className={`flex items-center gap-gutter-md px-gutter-md py-2.5 rounded-md transition-colors duration-state-change text-left cursor-pointer ${
                  isActive
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{
                    fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                  }}
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
