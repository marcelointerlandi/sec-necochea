import { useEffect, useState, useRef } from 'react';
import { galeriaService } from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, X, ImagePlus, Loader2, GripVertical } from 'lucide-react';

const MAX_FOTOS = 15;

function Modal({ onClose, onSaved }) {
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(null);
  const [titulo, setTitulo] = useState('');
  const fileRef = useRef();
  const [file, setFile] = useState(null);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { toast.error('Seleccioná una foto'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('foto', file);
      fd.append('titulo', titulo);
      await galeriaService.create(fd);
      toast.success('Foto agregada');
      onSaved();
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Error al subir la foto');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">Agregar foto a la galería</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          <div>
            <label className="label">Foto *</label>
            {preview && (
              <img src={preview} className="w-full h-48 object-cover rounded-lg mb-2" alt="preview" />
            )}
            <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-3 hover:border-primary-400 transition-colors">
              <ImagePlus size={20} className="text-gray-400" />
              <span className="text-sm text-gray-500">{file?.name || 'Seleccionar imagen'}</span>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </label>
            <p className="text-xs text-gray-400 mt-1">Máximo 5MB. Formatos: jpg, png, webp, gif.</p>
          </div>
          <div>
            <label className="label">Título (opcional)</label>
            <input
              type="text"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              className="input-field"
              placeholder="Ej: Asamblea de afiliados 2026"
            />
          </div>
          <div className="flex justify-end gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 size={16} className="animate-spin" />}
              Subir foto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminGaleria() {
  const [fotos, setFotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const load = () => galeriaService.getAll().then(setFotos).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta foto de la galería?')) return;
    try {
      await galeriaService.remove(id);
      toast.success('Foto eliminada');
      load();
    } catch { toast.error('Error al eliminar'); }
  };

  const handleSaved = () => { setModalOpen(false); load(); };

  const imgSrc = (f) => f.url?.startsWith('http') ? f.url : `/uploads/${f.url}`;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Galería de fotos</h1>
          <p className="text-gray-500 text-sm">{fotos.length} / {MAX_FOTOS} fotos</p>
        </div>
        {fotos.length < MAX_FOTOS && (
          <button onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={18} /> Agregar foto
          </button>
        )}
      </div>

      {fotos.length >= MAX_FOTOS && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl px-4 py-3 text-sm mb-4">
          Máximo de {MAX_FOTOS} fotos alcanzado. Eliminá alguna para agregar más.
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>
      ) : fotos.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <ImagePlus size={48} className="mx-auto mb-3 opacity-30" />
          <p>No hay fotos en la galería aún.</p>
          <button onClick={() => setModalOpen(true)} className="btn-primary mt-4">
            <Plus size={18} /> Agregar primera foto
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {fotos.map((f) => (
            <div key={f.id} className="group relative rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
              <img
                src={imgSrc(f)}
                alt={f.titulo}
                className="w-full h-36 object-cover"
                loading="lazy"
              />
              <div className="px-2 py-2">
                <p className="text-xs text-gray-600 truncate">{f.titulo || <span className="text-gray-300 italic">Sin título</span>}</p>
              </div>
              <button
                onClick={() => handleDelete(f.id)}
                className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {modalOpen && <Modal onClose={() => setModalOpen(false)} onSaved={handleSaved} />}
    </div>
  );
}
