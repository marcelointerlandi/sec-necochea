import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import {
  LayoutDashboard, Newspaper, Users, FlaskConical,
  Building2, Stethoscope, LogOut, Menu, ExternalLink, Image, Star
} from 'lucide-react';

const adminNavItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/actividades', icon: Newspaper, label: 'Actividades' },
  { to: '/admin/galeria', icon: Image, label: 'Galería' },
  { to: '/admin/beneficios', icon: Star, label: 'Beneficios' },
];

const superAdminNavItems = [
  { to: '/admin/profesionales', icon: Users, label: 'Profesionales' },
  { to: '/admin/practicas', icon: FlaskConical, label: 'Prácticas' },
  { to: '/admin/clinicas', icon: Building2, label: 'Clínicas' },
  { to: '/admin/especialidades', icon: Stethoscope, label: 'Especialidades' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const navItems = user?.role === 'superadmin'
    ? [...adminNavItems, ...superAdminNavItems]
    : adminNavItems;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center text-white text-xs font-bold">SEC</div>
          <div>
            <div className="font-bold text-gray-900 text-sm">Panel Admin</div>
            <div className="text-xs text-gray-500">{user?.username}</div>
            {user?.role === 'superadmin' && (
              <div className="text-xs font-medium text-primary-700">Super Admin</div>
            )}
          </div>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-primary-700 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-gray-200 space-y-1">
        <Link to="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
          <ExternalLink size={18} /> Ver sitio web
        </Link>
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
          <LogOut size={18} /> Cerrar sesión
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar desktop */}
      <aside className="hidden lg:block w-56 bg-white border-r border-gray-200 fixed top-0 left-0 h-full z-40">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="bg-black/40 flex-1" onClick={() => setSidebarOpen(false)} />
          <div className="w-56 bg-white h-full shadow-xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Top bar mobile */}
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="p-1 rounded-lg hover:bg-gray-100">
            <Menu size={22} />
          </button>
          <span className="font-semibold text-gray-900">Panel Admin</span>
        </div>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
