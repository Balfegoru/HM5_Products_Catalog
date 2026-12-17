import { NavLink } from 'react-router-dom';

interface NavigationProps {
    favoritesCount: number;
}

export function Navigation({ favoritesCount }: NavigationProps) {
    return (
        <header className="border-b border-slate-200 bg-white">
            <nav
                aria-label="Основная навигация"
                className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4"
            >
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive
                            ? 'text-base font-semibold text-slate-950 underline'
                            : 'text-base font-medium text-slate-600 hover:text-slate-950'
                    }
                >
                    Каталог
                </NavLink>

                <NavLink
                    to="/favorites"
                    className={({ isActive }) =>
                        isActive
                            ? 'text-base font-semibold text-slate-950 underline'
                            : 'text-base font-medium text-slate-600 hover:text-slate-950'
                    }
                >
                    Избранное ({favoritesCount})
                </NavLink>
            </nav>
        </header>
    );
}