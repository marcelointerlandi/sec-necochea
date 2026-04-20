import { useEffect, useState } from 'react';
import { beneficiosService } from '../../services/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';

export default function AdminBeneficios() {
  const [beneficios, setBeneficios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const load = () => beneficiosService.getAll().then(setBeneficios).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ emoji: '⭐', titulo: '', descripcion: '', orden: beneficios.length, activo: true });
    setShowForm(true);
  };

  const openEdit = (b) => {
    setEditing(b);
    reset({ emoji: b.emoji, titulo: b.titulo, descripcion: b.descripcion, orden: b.orden, activo: b.activo });
    setShowForm(true);
  };

  const closeForm = () => { setShowForm(false); setEditing(null); };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = { ...data, orden: Number(data.orden), activo: data.activo === true || data.activo === 'true' };
      if (editing) {
        await beneficiosService.update(editing.id, payload);
        toast.success('Beneficio actualizado');
      } else {
        await beneficiosService.create(payload);
        toast.success('Beneficio creado');
      }
      await load();
      closeForm();
    } catch { toast.error('Error al guardar'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este beneficio?')) return;
    try { await beneficiosService.remove(id); toast.success('Eliminado'); load(); }
    catch { toast.error('Error al eliminar'); }
  };

  const toggleActivo = async (b) => {
    try {
      await beneficiosService.update(b.id, { activo: !b.activo });
      toast.success(b.activo ? 'Beneficio desactivado' : 'Beneficio activado');
      load();
    } catch { toast.error('Error al actualizar'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Beneficios para afiliados</h1>
          <p className="text-gray-500 text-sm">{beneficios.length} beneficios · {beneficios.filter(b => b.activo).length} activos</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Nuevo beneficio</button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">{editing ? 'Editar beneficio' : 'Nuevo beneficio'}</h2>
            <button onClick={closeForm} className="p-1 rounded-lg hover:bg-gray-100"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div className="flex flex-wrap gap-3">
              <div className="w-20">
                <label className="label">Emoji</label>
                <input {...register('emoji')} className="input-field text-2xl text-center" placeholder="⭐" />
              </div>
              <div className="flex-1 min-w-40">
                <label className="label">Título *</label>
                <input {...register('titulo', { required: 'Requerido' })} className="input-field" placeholder="Ej: Atención médica" />
                {errors.titulo && <p className="text-red-500 text-xs mt-1">{errors.titulo.message}</p>}
              </div>
              <div className="w-20">
                <label className="label">Orden</label>
                <input type="number" {...register('orden')} className="input-field" min="0" />
              </div>
            </div>
            <div>
              <label className="label">Descripción</label>
              <textarea {...register('descripcion')} className="input-field resize-none" rows={2} placeholder="Descripción del beneficio..." />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="activo" {...register('activo')} className="rounded" />
              <label htmlFor="activo" className="text-sm text-gray-700">Activo (visible en el sitio)</label>
            </div>
            <div className="flex justify-end gap-2">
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
                <th className="text-left px-4 py-3 font-semibold text-gray-600 w-12">Emoji</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Título</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Descripción</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600 w-20">Estado</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {beneficios.map(b => (
                <tr key={b.id} className={`hover:bg-gray-50 ${!b.activo ? 'opacity-50' : ''}`}>
                  <td className="px-4 py-3 text-2xl">{b.emoji}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{b.titulo}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell max-w-xs truncate">{b.descripcion}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => toggleActivo(b)}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${b.activo ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                    >
                      {b.activo ? 'Activo' : 'Inactivo'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(b)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(b.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 size={16} /></button>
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
