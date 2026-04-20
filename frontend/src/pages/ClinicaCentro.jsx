import { useEffect, useState } from 'react';
import { profesionalesService, practicasService, clinicasService } from '../services/api';
import ProfesionalCard from '../components/ProfesionalCard';
import { Heart, MapPin, Phone, Clock, Loader2, CheckCircle2 } from 'lucide-react';

export default function ClinicaCentro() {
  const [clinica, setClinica] = useState(null);
  const [profesionales, setProfesionales] = useState([]);
  const [practicas, setPracticas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [especialidadFiltro, setEspecialidadFiltro] = useState('todas');

  useEffect(() => {
    Promise.all([
      clinicasService.getAll(),
      profesionalesService.getAll({ activo: true }),
      practicasService.getAll({ activa: true }),
    ]).then(([clinicas, profs, prac]) => {
      const c = clinicas.find(x => x.tipo === 'centro');
      setClinica(c);
      setProfesionales(profs.filter(p => p.clinica?.tipo === 'centro'));
      setPracticas(prac.filter(p => p.clinica?.tipo === 'centro'));
    }).finally(() => setLoading(false));
  }, []);

  const especialidades = [...new Set(profesionales.map(p => p.especialidad?.nombre).filter(Boolean))];

  const profesionalesFiltrados = especialidadFiltro === 'todas'
    ? profesionales
    : profesionales.filter(p => p.especialidad?.nombre === especialidadFiltro);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-700 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-5">
          <div className="hidden sm:flex w-16 h-16 bg-white/10 rounded-2xl items-center justify-center shrink-0">
            <Heart size={34} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black mb-2">Clínica Penovi Centro</h1>
            <p className="text-teal-200 text-lg max-w-2xl">
              Atención médica integral con especialistas. Nuestro compromiso con tu salud.
            </p>
          </div>
        </div>
      </section>

      {/* Info clínica */}
      {clinica && (
        <section className="bg-teal-50 border-b border-teal-100 py-8 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="text-teal-600 mt-0.5 shrink-0" size={20} />
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Dirección</div>
                <div className="text-gray-800">{clinica.direccion}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="text-teal-600 mt-0.5 shrink-0" size={20} />
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Teléfono</div>
                <div className="text-gray-800">{clinica.telefono}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="text-teal-600 mt-0.5 shrink-0" size={20} />
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Horario</div>
                <div className="text-gray-800">{clinica.horario_atencion}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Prácticas */}
      {practicas.length > 0 && (
        <section className="bg-gray-50 py-14 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="section-title">Prácticas y estudios</h2>
            <p className="section-subtitle">Servicios disponibles en esta sede</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {practicas.map(p => (
                <div key={p.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start gap-3">
                  <CheckCircle2 className="text-teal-500 mt-0.5 shrink-0" size={20} />
                  <div>
                    <div className="font-semibold text-gray-900">{p.nombre}</div>
                    {p.descripcion && <div className="text-sm text-gray-500 mt-0.5">{p.descripcion}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Profesionales */}
      <section className="py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">Profesionales</h2>
          <p className="section-subtitle">Nuestro equipo médico en la sede centro</p>

          {/* Filtro por especialidad */}
          {especialidades.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setEspecialidadFiltro('todas')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${especialidadFiltro === 'todas' ? 'bg-teal-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                Todas
              </button>
              {especialidades.map(esp => (
                <button
                  key={esp}
                  onClick={() => setEspecialidadFiltro(esp)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${especialidadFiltro === esp ? 'bg-teal-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {esp}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-teal-600" /></div>
          ) : profesionalesFiltrados.length === 0 ? (
            <div className="text-center py-16 text-gray-400">No hay profesionales disponibles.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {profesionalesFiltrados.map(p => <ProfesionalCard key={p.id} profesional={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
