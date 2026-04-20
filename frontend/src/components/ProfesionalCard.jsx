import { User, Clock } from 'lucide-react';

const DIAS_NOMBRE = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

function formatHora(time) {
  return time ? time.slice(0, 5) : '';
}

function groupHorarios(horarios) {
  return horarios
    .sort((a, b) => a.dia_semana - b.dia_semana)
    .map(h => `${DIAS_NOMBRE[h.dia_semana]} ${formatHora(h.hora_inicio)}–${formatHora(h.hora_fin)}`);
}

export default function ProfesionalCard({ profesional }) {
  const { nombre, apellido, matricula, descripcion, foto, especialidad, horarios = [] } = profesional;

  return (
    <div className="card flex flex-col">
      <div className="flex items-start gap-4 p-5">
        <div className="shrink-0">
          {foto ? (
            <img src={`/uploads/${foto}`} alt={`${nombre} ${apellido}`} className="w-16 h-16 rounded-full object-cover border-2 border-primary-100" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
              <User size={28} className="text-primary-600" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            {especialidad && (
              <span className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-medium">
                {especialidad.icono} {especialidad.nombre}
              </span>
            )}
          </div>
          <h3 className="font-bold text-gray-900 text-lg">Dr/a. {nombre} {apellido}</h3>
          {matricula && <p className="text-xs text-gray-500 mt-0.5">{matricula}</p>}
          {descripcion && <p className="text-sm text-gray-600 mt-2 leading-relaxed">{descripcion}</p>}
        </div>
      </div>

      {horarios.length > 0 && (
        <div className="border-t border-gray-100 px-5 py-3 bg-gray-50 rounded-b-xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <Clock size={13} /> Horarios de atención
          </div>
          <div className="space-y-1">
            {groupHorarios(horarios).map((h, i) => (
              <div key={i} className="text-sm text-gray-700">{h}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
