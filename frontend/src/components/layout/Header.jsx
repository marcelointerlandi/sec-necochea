import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/sindical', label: 'Sindical' },
  { to: '/clinica-centro', label: 'Clínica Centro' },
  { to: '/clinica-playa', label: 'Clínica Playa' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-primary-900 text-white shadow-lg sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-primary-800 text-xs text-primary-200 py-1">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Sindicato de Empleados de Comercio de Necochea</span>
          <Link to="/admin/login" className="hover:text-white transition-colors">Panel Admin</Link>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-primary-900 text-sm group-hover:bg-primary-100 transition-colors">
              SEC
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg leading-tight">SEC Necochea</div>
              <div className="text-primary-300 text-xs">Empleados de Comercio</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-primary-900'
                      : 'text-primary-100 hover:bg-primary-700'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-primary-700 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav className="md:hidden pb-3 space-y-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-white text-primary-900' : 'text-primary-100 hover:bg-primary-700'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
