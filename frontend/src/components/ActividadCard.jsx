import { Calendar, Star } from 'lucide-react';

const DIAS_SEMANA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function formatFecha(fechaStr) {
  if (!fechaStr) return '';
  const [y, m, d] = fechaStr.split('-').map(Number);
  return `${d} de ${MESES[m - 1]} de ${y}`;
}

export default function ActividadCard({ actividad }) {
  const { titulo, descripcion, foto, fecha, destacada } = actividad;
  const imgSrc = foto ? (foto.startsWith('http') ? foto : `/uploads/${foto}`) : null;
  return (
    <div className={`card flex flex-col ${destacada ? 'ring-2 ring-primary-500' : ''}`}>
      {imgSrc ? (
        <div className="relative h-52 overflow-hidden">
          <img src={imgSrc} alt={titulo} className="w-full h-full object-cover" />
          {destacada && (
            <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <Star size={12} fill="currentColor" /> Destacada
            </span>
          )}
        </div>
      ) : (
        <div className="h-52 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
          <span className="text-5xl">📋</span>
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        {fecha && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
            <Calendar size={13} />
            <span>{formatFecha(fecha)}</span>
          </div>
        )}
        <h3 className="font-bold text-gray-900 text-lg leading-snug mb-2">{titulo}</h3>
        {descripcion && (
          <p className="text-gray-600 text-sm leading-relaxed flex-1 line-clamp-4">{descripcion}</p>
        )}
      </div>
    </div>
  );
}
