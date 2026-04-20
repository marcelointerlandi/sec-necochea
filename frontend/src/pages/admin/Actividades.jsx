import { useEffect, useState, useRef } from 'react';
import { actividadesService } from '../../services/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, ImagePlus, Star, Loader2 } from 'lucide-react';

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

export default function AdminActividades() {
  const [actividades, setActividades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

  const load = () => actividadesService.getAll().then(setActividades).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); reset({}); setPreview(null); setModalOpen(true); };
  const openEdit = (a) => {
    setEditing(a);
    reset({ titulo: a.titulo, descripcion: a.descripcion, fecha: a.fecha, destacada: a.destacada });
    setPreview(a.foto ? (a.foto.startsWith('http') ? a.foto : `/uploads/${a.foto}`) : null);
    setModalOpen(true);
  };
  const closeModal = () => { setModalOpen(false); setPreview(null); };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('titulo', data.titulo);
      fd.append('descripcion', data.descripcion || '');
      fd.append('fecha', data.fecha || '');
      fd.append('destacada', data.destacada ? 'true' : 'false');
      if (data.foto?.[0]) fd.append('foto', data.foto[0]);
      if (editing) {
        await actividadesService.update(editing.id, fd);
        toast.success('Actividad actualizada');
      } else {
        await actividadesService.create(fd);
        toast.success('Actividad creada');
      }
      await load();
      closeModal();
    } catch {
      toast.error('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta actividad?')) return;
    try {
      await actividadesService.remove(id);
      toast.success('Eliminada');
      load();
    } catch { toast.error('Error al eliminar'); }
  };

  const watchFoto = watch('foto');
  useEffect(() => {
    if (watchFoto?.[0]) {
      const url = URL.createObjectURL(watchFoto[0]);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [watchFoto]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Actividades sindicales</h1>
          <p className="text-gray-500 text-sm">{actividades.length} actividades publicadas</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Nueva actividad</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>
      ) : actividades.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No hay actividades aún.</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Título</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Fecha</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Destacada</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {actividades.map(a => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {a.foto && <img src={a.foto.startsWith('http') ? a.foto : `/uploads/${a.foto}`} className="w-10 h-10 rounded-lg object-cover shrink-0" />}
                      <span className="font-medium text-gray-900 line-clamp-1">{a.titulo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{a.fecha || '—'}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {a.destacada && <span className="inline-flex items-center gap-1 text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded-full text-xs"><Star size={11} fill="currentColor" /> Sí</span>}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(a.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <Modal title={editing ? 'Editar actividad' : 'Nueva actividad'} onClose={closeModal}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Título *</label>
              <input {...register('titulo', { required: 'Requerido' })} className="input-field" placeholder="Título de la actividad" />
              {errors.titulo && <p className="text-red-500 text-xs mt-1">{errors.titulo.message}</p>}
            </div>
            <div>
              <label className="label">Descripción</label>
              <textarea {...register('descripcion')} className="input-field resize-none" rows={4} placeholder="Descripción de la actividad..." />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Fecha</label>
                <input {...register('fecha')} type="date" className="input-field" />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input {...register('destacada')} type="checkbox" className="w-4 h-4 rounded" />
                  <span className="text-sm font-medium text-gray-700">Destacada</span>
                </label>
              </div>
            </div>
            <div>
              <label className="label">Foto</label>
              {preview && <img src={preview} className="w-full h-40 object-cover rounded-lg mb-2" />}
              <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-3 hover:border-primary-400 transition-colors">
                <ImagePlus size={20} className="text-gray-400" />
                <span className="text-sm text-gray-500">{watchFoto?.[0]?.name || 'Seleccionar imagen'}</span>
                <input {...register('foto')} type="file" accept="image/*" className="hidden" />
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="btn-secondary">Cancelar</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 size={16} className="animate-spin" />}
                {editing ? 'Guardar cambios' : 'Publicar'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
