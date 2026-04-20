import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { actividadesService, galeriaService } from '../services/api';
import ActividadCard from '../components/ActividadCard';
import AfiliacionModal from '../components/AfiliacionModal';
import Carrusel from '../components/Carrusel';
import { ArrowRight, Users, Heart, Waves, UserPlus, FileText, Target, Eye, Shield, ExternalLink } from 'lucide-react';

const DDJJ_URL = import.meta.env.VITE_DDJJ_URL || 'https://www.afip.gob.ar';

const sections = [
  {
    to: '/sindical',
    icon: <Users size={32} className="text-primary-500" />,
    title: 'Área Sindical',
    desc: 'Noticias, novedades y actividades del sindicato. Conocé tus derechos, convenios colectivos y los logros de tu gremio.',
    color: 'from-primary-50 to-blue-50',
    border: 'border-primary-200',
  },
  {
    to: '/clinica-centro',
    icon: <Heart size={32} className="text-teal-500" />,
    title: 'Clínica Penovi Centro',
    desc: 'Atención médica integral en nuestra sede central. Especialistas, turnos y todos los servicios de salud.',
    color: 'from-teal-50 to-emerald-50',
    border: 'border-teal-200',
  },
  {
    to: '/clinica-playa',
    icon: <Waves size={32} className="text-cyan-500" />,
    title: 'Clínica Penovi Playa',
    desc: 'Sucursal zona playa. La misma calidad médica, más cerca de tu hogar.',
    color: 'from-cyan-50 to-sky-50',
    border: 'border-cyan-200',
  },
];

const valores = [
  {
    icon: <Target size={28} className="text-primary-600" />,
    titulo: 'Misión',
    texto: 'Defender y promover los derechos laborales de los trabajadores del comercio de Necochea, garantizando condiciones de trabajo dignas, salarios justos y acceso a servicios de salud y bienestar para todos nuestros afiliados y sus familias.',
  },
  {
    icon: <Eye size={28} className="text-primary-600" />,
    titulo: 'Visión',
    texto: 'Ser el sindicato de referencia en la región, reconocido por su solidez institucional, la calidad de los servicios que brinda y su capacidad de negociación para alcanzar mejoras concretas y sostenidas en la vida de los trabajadores del comercio.',
  },
  {
    icon: <Shield size={28} className="text-primary-600" />,
    titulo: 'Valores',
    texto: 'Solidaridad, transparencia, compromiso con el trabajador, honestidad en la gestión y defensa irrenunciable de los derechos laborales. Creemos en la unión como herramienta de transformación social.',
  },
];

export default function Home() {
  const [actividades, setActividades] = useState([]);
  const [fotos, setFotos] = useState([]);
  const [modalAfiliacion, setModalAfiliacion] = useState(false);

  useEffect(() => {
    actividadesService.getAll().then(data => setActividades(data.filter(a => a.destacada).slice(0, 6)));
    galeriaService.getAll().then(setFotos).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <span className="text-4xl font-black text-white">SEC</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
            Sindicato de Empleados<br />de Comercio de Necochea
          </h1>
          <p className="text-primary-200 text-xl mb-10 max-w-2xl mx-auto">
            Defendiendo los derechos de los trabajadores del comercio y brindando atención médica de calidad a nuestros afiliados.
          </p>
        </div>
      </section>

      {/* Accesos rápidos - DDJJ y Afiliación */}
      <section className="bg-primary-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setModalAfiliacion(true)}
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-colors border border-white/20"
          >
            <UserPlus size={20} className="text-yellow-300" />
            <div className="text-left">
              <div className="font-semibold text-sm">Quiero afiliarme</div>
              <div className="text-primary-300 text-xs">Completá el formulario online</div>
            </div>
            <ArrowRight size={16} className="text-primary-300 ml-2" />
          </button>
          <a
            href={DDJJ_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-colors border border-white/20"
          >
            <FileText size={20} className="text-yellow-300" />
            <div className="text-left">
              <div className="font-semibold text-sm">Declaraciones juradas</div>
              <div className="text-primary-300 text-xs">Acceder al portal de DDJJ</div>
            </div>
            <ExternalLink size={14} className="text-primary-300 ml-2" />
          </a>
        </div>
      </section>

      {/* Secciones */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center">Nuestros servicios</h2>
          <p className="section-subtitle text-center">Todo lo que el sindicato ofrece para vos y tu familia</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sections.map(({ to, icon, title, desc, color, border }) => (
              <Link key={to} to={to} className={`bg-gradient-to-br ${color} border ${border} rounded-2xl p-6 hover:shadow-lg transition-shadow group`}>
                <div className="mb-4">{icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="inline-flex items-center gap-1 text-primary-700 text-sm font-semibold group-hover:gap-2 transition-all">
                  Ver más <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre nosotros - Misión y Valores */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Sobre nosotros</h2>
            <p className="section-subtitle">Más de 50 años trabajando para los empleados del comercio de Necochea</p>
          </div>

          {/* Descripción institucional */}
          <div className="bg-gradient-to-br from-primary-900 to-primary-700 text-white rounded-2xl p-8 mb-10 max-w-4xl mx-auto text-center">
            <div className="text-5xl font-black text-white/20 mb-2">SEC</div>
            <p className="text-primary-100 text-lg leading-relaxed">
              El <strong className="text-white">Sindicato de Empleados de Comercio de Necochea</strong> es la organización gremial que representa a los trabajadores del sector comercial de Necochea y la región. Con décadas de trayectoria, gestionamos convenios colectivos, brindamos atención médica en nuestras clínicas propias y luchamos día a día por una vida mejor para cada uno de nuestros afiliados.
            </p>
          </div>

          {/* Misión, Visión, Valores */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valores.map(({ icon, titulo, texto }) => (
              <div key={titulo} className="border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actividades destacadas */}
      {actividades.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="section-title mb-1">Actividades destacadas</h2>
                <p className="text-gray-500">Las últimas novedades del sindicato</p>
              </div>
              <Link to="/sindical" className="btn-secondary text-sm">Ver todas <ArrowRight size={15} /></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {actividades.map(a => <ActividadCard key={a.id} actividad={a} />)}
            </div>
          </div>
        </section>
      )}

      {/* Galería carrusel */}
      {fotos.length > 0 && <Carrusel fotos={fotos} />}

      {/* Banner afiliación */}
      <section className="py-14 px-4 bg-primary-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <UserPlus size={40} className="text-yellow-300 mx-auto mb-4" />
          <h2 className="text-3xl font-black mb-3">¿Todavía no estás afiliado?</h2>
          <p className="text-primary-200 text-lg mb-6">
            Afiliate al SEC Necochea y accedé a todos los beneficios: atención médica, asesoramiento legal, capacitaciones y mucho más.
          </p>
          <button
            onClick={() => setModalAfiliacion(true)}
            className="bg-yellow-400 hover:bg-yellow-300 text-yellow-900 font-bold px-8 py-3 rounded-full transition-colors inline-flex items-center gap-2 text-lg"
          >
            <UserPlus size={20} /> Quiero afiliarme
          </button>
        </div>
      </section>

      {modalAfiliacion && <AfiliacionModal onClose={() => setModalAfiliacion(false)} />}
    </div>
  );
}
