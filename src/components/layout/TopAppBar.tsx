import { useEffect, useRef, useState } from 'react';
import type { User } from '../../types/note';
import { BrandLogo } from '../common/BrandLogo';

interface TopAppBarProps {
  user: User;
  searchQuery: string;
  searchPlaceholder: string;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onSearchChange: (value: string) => void;
  onNavigateHome: () => void;
  onLogout: () => void;
}

export function TopAppBar({
  user,
  searchQuery,
  searchPlaceholder,
  isSidebarOpen,
  onToggleSidebar,
  onSearchChange,
  onNavigateHome,
  onLogout,
}: TopAppBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface-container-lowest px-gutter-md md:px-gutter-lg py-3">
      <div className="flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        {/* Left: Menu Toggle + Brand */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Abrir menú lateral"
            aria-expanded={isSidebarOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-gutter-sm cursor-pointer"
          >
            <BrandLogo size="sm" />
            <span className="font-headline text-headline-md text-light-on-surface hidden sm:inline">
              Libreta
            </span>
          </button>
        </div>

        {/* Center: Searchbar */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center flex-1 max-w-xl rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 focus-within:bg-light-surface-container-lowest focus-within:border-light-primary transition-colors duration-state-change"
        >
          <button
            type="submit"
            aria-label="Buscar notas"
            className="inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface mr-2"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </button>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
          />
        </form>

        {/* Right: User Avatar + Logout Dropdown */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            aria-label="Menú de usuario"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-gutter-sm rounded-full p-1 pr-2 hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg">
              {user.initials}
            </span>
            <span className="font-label text-label-md text-light-on-surface hidden lg:inline">
              {user.name}
            </span>
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant hidden sm:inline">
              expand_more
            </span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-lg p-gutter-sm z-40"
            >
              <div className="px-gutter-sm py-gutter-xs border-b border-light-outline-variant mb-gutter-xs">
                <p className="font-label text-label-lg text-light-on-surface">
                  {user.name}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {user.email}
                </p>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                className="flex items-center gap-gutter-sm w-full px-gutter-sm py-2 rounded-md text-light-error hover:bg-light-error-container hover:text-light-on-error-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  logout
                </span>
                <span className="font-label text-label-lg">Cerrar sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
