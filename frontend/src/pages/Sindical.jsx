import { useEffect, useState } from 'react';
import { actividadesService, beneficiosService } from '../services/api';
import ActividadCard from '../components/ActividadCard';
import { Users, Loader2, Shield } from 'lucide-react';

const AUTORIDADES = [
  { cargo: 'Secretario General',            nombre: 'Roberto Héctor Mansilla'      },
  { cargo: 'Secretario General Adjunto',    nombre: 'Graciela Beatriz Ferreyra'    },
  { cargo: 'Secretario de Organización',    nombre: 'Carlos Alberto Domínguez'     },
  { cargo: 'Secretaria de Actas',           nombre: 'María Eugenia Palavecino'     },
  { cargo: 'Tesorero',                      nombre: 'Jorge Luis Benítez'           },
  { cargo: 'Pro-Tesorero',                  nombre: 'Silvana Verónica Quiroga'     },
  { cargo: 'Secretario de Prensa',          nombre: 'Marcelo Andrés Gómez'        },
  { cargo: 'Secretaria de Cultura',         nombre: 'Patricia Inés Villalba'       },
  { cargo: 'Secretario de Deportes',        nombre: 'Diego Sebastián Acosta'      },
  { cargo: 'Secretario de Obras Sociales',  nombre: 'Néstor Fabián Ríos'          },
  { cargo: 'Vocal Titular 1°',              nombre: 'Ana Lucía Pereyra'            },
  { cargo: 'Vocal Titular 2°',              nombre: 'Gustavo Ramón Suárez'        },
  { cargo: 'Vocal Titular 3°',              nombre: 'Liliana Susana Morales'       },
  { cargo: 'Vocal Titular 4°',              nombre: 'Hernán Eduardo Castillo'      },
  { cargo: 'Vocal Titular 5°',              nombre: 'Claudia Noelia Medina'        },
  { cargo: 'Vocal Suplente 1°',             nombre: 'Rodrigo Ezequiel Torres'      },
  { cargo: 'Vocal Suplente 2°',             nombre: 'Verónica Alejandra Soto'      },
  { cargo: 'Revisor de Cuentas Titular',    nombre: 'Eduardo Martín Pacheco'       },
  { cargo: 'Revisor de Cuentas Suplente',   nombre: 'Mónica Cecilia Herrera'       },
  { cargo: 'Delegado Paritario',            nombre: 'Lucas Damián Navarro'         },
];

export default function Sindical() {
  const [actividades, setActividades] = useState([]);
  const [beneficios, setBeneficios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      actividadesService.getAll(),
      beneficiosService.getAll({ activo: true }),
    ]).then(([acts, bens]) => {
      setActividades(acts);
      setBeneficios(bens);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-5">
          <div className="hidden sm:flex w-16 h-16 bg-white/10 rounded-2xl items-center justify-center shrink-0">
            <Users size={34} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black mb-2">Área Sindical</h1>
            <p className="text-primary-200 text-lg max-w-2xl">
              Actividades, novedades, acuerdos y logros del Sindicato de Empleados de Comercio de Necochea.
            </p>
          </div>
        </div>
      </section>

      {/* Info sindical */}
      <section className="bg-primary-50 border-b border-primary-100 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="text-3xl font-black text-primary-700 mb-1">+3.000</div>
            <div className="text-gray-600 text-sm">Afiliados activos</div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-black text-primary-700 mb-1">50+</div>
            <div className="text-gray-600 text-sm">Años de trayectoria</div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-black text-primary-700 mb-1">2</div>
            <div className="text-gray-600 text-sm">Clínicas de salud</div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      {beneficios.length > 0 && (
        <section className="py-14 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="section-title">Beneficios para afiliados</h2>
            <p className="section-subtitle">Todo lo que el sindicato pone a tu disposición</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {beneficios.map(b => (
                <div key={b.id} className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all">
                  <div className="text-3xl mb-3">{b.emoji}</div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm">{b.titulo}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{b.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Actividades */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">Actividades sindicales</h2>
          <p className="section-subtitle">Mantente informado sobre las novedades gremiales</p>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 size={36} className="animate-spin text-primary-600" />
            </div>
          ) : actividades.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Users size={48} className="mx-auto mb-3 opacity-40" />
              <p>No hay actividades publicadas aún.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {actividades.map(a => <ActividadCard key={a.id} actividad={a} />)}
            </div>
          )}
        </div>
      </section>

      {/* Comisión Directiva */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={26} className="text-primary-700" />
            <h2 className="section-title mb-0">Comisión Directiva</h2>
          </div>
          <p className="section-subtitle mb-8">Autoridades del Sindicato de Empleados de Comercio de Necochea — Período 2024–2027</p>

          <div className="bg-gradient-to-br from-primary-900 to-primary-700 text-white rounded-2xl p-6 mb-6 flex items-center gap-5 max-w-lg">
            <div className="w-14 h-14 bg-white/15 rounded-full flex items-center justify-center shrink-0">
              <Shield size={28} className="text-white" />
            </div>
            <div>
              <div className="text-primary-200 text-sm font-semibold uppercase tracking-wider mb-0.5">{AUTORIDADES[0].cargo}</div>
              <div className="text-white text-xl font-black">{AUTORIDADES[0].nombre}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AUTORIDADES.slice(1).map(({ cargo, nombre }) => (
              <div key={cargo} className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 hover:border-primary-200 hover:bg-primary-50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm shrink-0">
                  {nombre.split(' ').slice(-1)[0][0]}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900 text-sm truncate">{nombre}</div>
                  <div className="text-xs text-primary-600 font-medium">{cargo}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
