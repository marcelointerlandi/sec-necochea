import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carrusel({ fotos }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % fotos.length);
  }, [fotos.length]);

  const prev = () => {
    setCurrent(c => (c - 1 + fotos.length) % fotos.length);
    resetTimer();
  };

  const goTo = (i) => { setCurrent(i); resetTimer(); };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  useEffect(() => {
    if (fotos.length <= 1) return;
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [next, fotos.length]);

  if (!fotos.length) return null;

  const imgSrc = (f) => f.url?.startsWith('http') ? f.url : `/uploads/${f.url}`;

  return (
    <section className="py-14 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-center">Galería de fotos</h2>
        <p className="section-subtitle text-center mb-8">Momentos de nuestra actividad sindical</p>

        <div className="relative rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto select-none">
          {/* Slides */}
          <div className="relative h-72 sm:h-96 md:h-[480px] bg-gray-900">
            {fotos.map((f, i) => (
              <div
                key={f.id}
                className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                <img
                  src={imgSrc(f)}
                  alt={f.titulo}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {f.titulo && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-4">
                    <p className="text-white font-medium text-sm sm:text-base">{f.titulo}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Flechas */}
          {fotos.length > 1 && (
            <>
              <button
                onClick={() => { prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-colors z-10"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => { next(); resetTimer(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-colors z-10"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Contador */}
          {fotos.length > 1 && (
            <div className="absolute top-3 right-3 bg-black/50 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm z-10">
              {current + 1} / {fotos.length}
            </div>
          )}
        </div>

        {/* Puntos */}
        {fotos.length > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {fotos.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-primary-700 scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
              />
            ))}
          </div>
        )}

        {/* Miniaturas (solo si hay más de 2) */}
        {fotos.length > 2 && (
          <div className="flex gap-2 justify-center mt-4 flex-wrap max-w-4xl mx-auto">
            {fotos.map((f, i) => (
              <button
                key={f.id}
                onClick={() => goTo(i)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${i === current ? 'border-primary-600 opacity-100' : 'border-transparent opacity-50 hover:opacity-75'}`}
              >
                <img src={imgSrc(f)} alt={f.titulo} className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
