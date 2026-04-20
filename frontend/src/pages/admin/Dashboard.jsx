import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { actividadesService, profesionalesService, practicasService, especialidadesService } from '../../services/api';
import { Newspaper, Users, FlaskConical, Stethoscope, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ actividades: 0, profesionales: 0, practicas: 0, especialidades: 0 });

  useEffect(() => {
    Promise.all([
      actividadesService.getAll(),
      profesionalesService.getAll(),
      practicasService.getAll(),
      especialidadesService.getAll(),
    ]).then(([act, prof, prac, esp]) => {
      setStats({ actividades: act.length, profesionales: prof.length, practicas: prac.length, especialidades: esp.length });
    });
  }, []);

  const cards = [
    { to: '/admin/actividades', icon: Newspaper, label: 'Actividades sindicales', count: stats.actividades, color: 'bg-blue-500', bg: 'bg-blue-50', text: 'text-blue-700' },
    { to: '/admin/profesionales', icon: Users, label: 'Profesionales', count: stats.profesionales, color: 'bg-teal-500', bg: 'bg-teal-50', text: 'text-teal-700' },
    { to: '/admin/practicas', icon: FlaskConical, label: 'Prácticas médicas', count: stats.practicas, color: 'bg-purple-500', bg: 'bg-purple-50', text: 'text-purple-700' },
    { to: '/admin/especialidades', icon: Stethoscope, label: 'Especialidades', count: stats.especialidades, color: 'bg-orange-500', bg: 'bg-orange-50', text: 'text-orange-700' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
      <p className="text-gray-500 mb-8">Resumen general del sitio web</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map(({ to, icon: Icon, label, count, color, bg, text }) => (
          <Link key={to} to={to} className={`${bg} rounded-xl p-5 hover:shadow-md transition-shadow`}>
            <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center mb-3`}>
              <Icon size={20} className="text-white" />
            </div>
            <div className={`text-3xl font-black ${text} mb-1`}>{count}</div>
            <div className="text-sm text-gray-600 font-medium">{label}</div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Acceso rápido</h2>
        <div className="space-y-3">
          {[
            { to: '/admin/actividades', label: 'Publicar nueva actividad sindical', desc: 'Añadí noticias y novedades con foto' },
            { to: '/admin/profesionales', label: 'Agregar profesional médico', desc: 'Registrá un nuevo médico o especialista con sus horarios' },
            { to: '/admin/practicas', label: 'Agregar práctica o servicio', desc: 'Publicá nuevas prácticas disponibles en las clínicas' },
            { to: '/admin/clinicas', label: 'Editar datos de las clínicas', desc: 'Actualizá dirección, teléfono o WhatsApp' },
          ].map(({ to, label, desc }) => (
            <Link key={to} to={to} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 group transition-colors border border-transparent hover:border-gray-100">
              <div>
                <div className="font-medium text-gray-900 text-sm">{label}</div>
                <div className="text-xs text-gray-500">{desc}</div>
              </div>
              <ArrowRight size={16} className="text-gray-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
