import { useEffect, useState } from 'react';
import { clinicasService } from '../../services/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Pencil, X, Loader2, Building2 } from 'lucide-react';

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

export default function AdminClinicas() {
  const [clinicas, setClinicas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const load = () => clinicasService.getAll().then(setClinicas).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const openEdit = (c) => {
    setEditing(c);
    reset({ nombre: c.nombre, direccion: c.direccion, telefono: c.telefono, whatsapp: c.whatsapp, descripcion: c.descripcion, horario_atencion: c.horario_atencion });
  };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await clinicasService.update(editing.id, data);
      toast.success('Clínica actualizada');
      await load();
      setEditing(null);
    } catch { toast.error('Error al guardar'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Clínicas</h1>
      <p className="text-gray-500 mb-6 text-sm">Editá los datos de contacto y horarios de cada clínica</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {clinicas.map(c => (
          <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Building2 size={20} className="text-teal-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">{c.nombre}</div>
                  <div className="text-xs text-gray-500 capitalize">{c.tipo}</div>
                </div>
              </div>
              <button onClick={() => openEdit(c)} className="btn-secondary text-sm py-1.5 px-3"><Pencil size={15} /> Editar</button>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="text-gray-600"><span className="font-medium text-gray-700">Dirección:</span> {c.direccion || '—'}</div>
              <div className="text-gray-600"><span className="font-medium text-gray-700">Teléfono:</span> {c.telefono || '—'}</div>
              <div className="text-gray-600"><span className="font-medium text-gray-700">WhatsApp:</span> {c.whatsapp || '—'}</div>
              <div className="text-gray-600"><span className="font-medium text-gray-700">Horario:</span> {c.horario_atencion || '—'}</div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={`Editar: ${editing.nombre}`} onClose={() => setEditing(null)}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Nombre</label>
              <input {...register('nombre')} className="input-field" />
            </div>
            <div>
              <label className="label">Dirección</label>
              <input {...register('direccion')} className="input-field" placeholder="Calle y número" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Teléfono</label>
                <input {...register('telefono')} className="input-field" placeholder="02262-XXXXXX" />
              </div>
              <div>
                <label className="label">WhatsApp</label>
                <input {...register('whatsapp')} className="input-field" placeholder="5492262XXXXXX" />
              </div>
            </div>
            <div>
              <label className="label">Horario de atención</label>
              <input {...register('horario_atencion')} className="input-field" placeholder="Lun–Vie 7:00–20:00" />
            </div>
            <div>
              <label className="label">Descripción</label>
              <textarea {...register('descripcion')} className="input-field resize-none" rows={2} />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="btn-secondary">Cancelar</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 size={16} className="animate-spin" />}
                Guardar cambios
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
