import { Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Institución */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-700 rounded-full flex items-center justify-center font-bold text-white text-sm">SEC</div>
              <div>
                <div className="font-bold text-white">SEC Necochea</div>
                <div className="text-xs text-gray-400">Empleados de Comercio</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Sindicato de Empleados de Comercio de Necochea. Defendemos los derechos de los trabajadores del comercio y brindamos servicios de salud de calidad a nuestros afiliados.
            </p>
          </div>

          {/* Clínica Centro */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Clínica Penovi Centro</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start"><MapPin size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>Av. 59 N° 3302, Necochea</span></li>
              <li className="flex gap-2 items-start"><Phone size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>02262-420000</span></li>
              <li className="flex gap-2 items-start"><Clock size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>Lun–Vie 7:00–20:00 | Sáb 7:00–13:00</span></li>
            </ul>
          </div>

          {/* Clínica Playa */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Clínica Penovi Playa</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start"><MapPin size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>Calle 96 N° 400, Necochea</span></li>
              <li className="flex gap-2 items-start"><Phone size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>02262-431000</span></li>
              <li className="flex gap-2 items-start"><Clock size={16} className="mt-0.5 text-primary-400 shrink-0" /><span>Lun–Vie 8:00–19:00 | Sáb 8:00–12:00</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <span>© {new Date().getFullYear()} Sindicato de Empleados de Comercio de Necochea. Todos los derechos reservados.</span>
          <span className="text-gray-600">
            Sitio web desarrollado por{' '}
            <span className="text-gray-400 font-medium">Marcelo Interlandi</span>
            {' · '}
            <span className="text-gray-400">2262 677470</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
