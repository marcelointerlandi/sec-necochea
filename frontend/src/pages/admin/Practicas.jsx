import { useEffect, useState } from 'react';
import { practicasService, clinicasService } from '../../services/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

export default function AdminPracticas() {
  const [practicas, setPracticas] = useState([]);
  const [clinicas, setClinicas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const load = () =>
    Promise.all([practicasService.getAll(), clinicasService.getAll()])
    .then(([p, c]) => { setPracticas(p); setClinicas(c); })
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); reset({}); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p); reset({ nombre: p.nombre, descripcion: p.descripcion, clinica_id: p.clinica_id, activa: p.activa }); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await practicasService.update(editing.id, { ...data, activa: data.activa ? 'true' : 'false' });
        toast.success('Práctica actualizada');
      } else {
        await practicasService.create({ ...data, activa: data.activa ? 'true' : 'false' });
        toast.success('Práctica creada');
      }
      await load();
      closeModal();
    } catch { toast.error('Error al guardar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta práctica?')) return;
    try { await practicasService.remove(id); toast.success('Eliminada'); load(); }
    catch { toast.error('Error al eliminar'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Prácticas y servicios</h1>
          <p className="text-gray-500 text-sm">{practicas.length} prácticas registradas</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Nueva práctica</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Nombre</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Clínica</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Estado</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {practicas.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{p.nombre}</div>
                    {p.descripcion && <div className="text-xs text-gray-500 line-clamp-1">{p.descripcion}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell">{p.clinica?.nombre || '—'}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.activa ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{p.activa ? 'Activa' : 'Inactiva'}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <Modal title={editing ? 'Editar práctica' : 'Nueva práctica'} onClose={closeModal}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Nombre *</label>
              <input {...register('nombre', { required: 'Requerido' })} className="input-field" placeholder="Nombre de la práctica" />
              {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
            </div>
            <div>
              <label className="label">Descripción</label>
              <textarea {...register('descripcion')} className="input-field resize-none" rows={2} placeholder="Descripción breve..." />
            </div>
            <div>
              <label className="label">Clínica *</label>
              <select {...register('clinica_id', { required: 'Requerido' })} className="input-field">
                <option value="">Seleccionar clínica...</option>
                {clinicas.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
              {errors.clinica_id && <p className="text-red-500 text-xs mt-1">{errors.clinica_id.message}</p>}
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('activa')} type="checkbox" className="w-4 h-4 rounded" defaultChecked />
              <span className="text-sm font-medium text-gray-700">Activa (visible en el sitio)</span>
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="btn-secondary">Cancelar</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 size={16} className="animate-spin" />}
                {editing ? 'Guardar' : 'Crear'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
