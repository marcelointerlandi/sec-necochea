import { useEffect, useState } from 'react';
import { especialidadesService } from '../../services/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';

export default function AdminEspecialidades() {
  const [especialidades, setEspecialidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const load = () => especialidadesService.getAll().then(setEspecialidades).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); reset({ nombre: '', icono: '🏥' }); setShowForm(true); };
  const openEdit = (e) => { setEditing(e); reset({ nombre: e.nombre, icono: e.icono }); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      if (editing) {
        await especialidadesService.update(editing.id, data);
        toast.success('Especialidad actualizada');
      } else {
        await especialidadesService.create(data);
        toast.success('Especialidad creada');
      }
      await load();
      closeForm();
    } catch { toast.error('Error al guardar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta especialidad?')) return;
    try { await especialidadesService.remove(id); toast.success('Eliminada'); load(); }
    catch { toast.error('No se puede eliminar si tiene profesionales asignados'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Especialidades médicas</h1>
          <p className="text-gray-500 text-sm">{especialidades.length} especialidades</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Nueva especialidad</button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">{editing ? 'Editar especialidad' : 'Nueva especialidad'}</h2>
            <button onClick={closeForm} className="p-1 rounded-lg hover:bg-gray-100"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap items-end gap-3">
            <div className="w-20">
              <label className="label">Icono</label>
              <input {...register('icono')} className="input-field text-2xl text-center" placeholder="🏥" />
            </div>
            <div className="flex-1 min-w-40">
              <label className="label">Nombre *</label>
              <input {...register('nombre', { required: 'Requerido' })} className="input-field" placeholder="Ej: Cardiología" />
              {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={closeForm} className="btn-secondary">Cancelar</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 size={15} className="animate-spin" />}
                {editing ? 'Guardar' : 'Crear'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Icono</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Nombre</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {especialidades.map(e => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-2xl">{e.icono}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{e.nombre}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(e)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(e.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
