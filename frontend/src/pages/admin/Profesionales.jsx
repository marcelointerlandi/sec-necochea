import { useEffect, useState } from 'react';
import { profesionalesService, especialidadesService, clinicasService } from '../../services/api';
import { useForm, useFieldArray } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, ImagePlus, PlusCircle, Loader2 } from 'lucide-react';

const DIAS = [
  { value: 1, label: 'Lunes' }, { value: 2, label: 'Martes' }, { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' }, { value: 5, label: 'Viernes' }, { value: 6, label: 'Sábado' }, { value: 7, label: 'Domingo' },
];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-bold text-lg text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-4">{children}</div>
      </div>
    </div>
  );
}

export default function AdminProfesionales() {
  const [profesionales, setProfesionales] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [clinicas, setClinicas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(null);
  const [filtroClinica, setFiltroClinica] = useState('');

  const { register, handleSubmit, reset, watch, control, formState: { errors } } = useForm({
    defaultValues: { horarios: [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'horarios' });

  const load = () =>
    Promise.all([
      profesionalesService.getAll(),
      especialidadesService.getAll(),
      clinicasService.getAll(),
    ]).then(([p, e, c]) => { setProfesionales(p); setEspecialidades(e); setClinicas(c); })
    .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ horarios: [{ dia_semana: 1, hora_inicio: '09:00', hora_fin: '13:00' }] });
    setPreview(null);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    reset({
      nombre: p.nombre, apellido: p.apellido, matricula: p.matricula || '',
      descripcion: p.descripcion || '', clinica_id: p.clinica_id, especialidad_id: p.especialidad_id,
      activo: p.activo,
      horarios: p.horarios?.map(h => ({ dia_semana: h.dia_semana, hora_inicio: h.hora_inicio?.slice(0,5), hora_fin: h.hora_fin?.slice(0,5) })) || [],
    });
    setPreview(p.foto ? `/uploads/${p.foto}` : null);
    setModalOpen(true);
  };

  const closeModal = () => { setModalOpen(false); setPreview(null); };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const fd = new FormData();
      ['nombre', 'apellido', 'matricula', 'descripcion', 'clinica_id', 'especialidad_id'].forEach(k => fd.append(k, data[k] || ''));
      fd.append('activo', data.activo ? 'true' : 'false');
      fd.append('horarios', JSON.stringify(data.horarios));
      if (data.foto?.[0]) fd.append('foto', data.foto[0]);
      if (editing) {
        await profesionalesService.update(editing.id, fd);
        toast.success('Profesional actualizado');
      } else {
        await profesionalesService.create(fd);
        toast.success('Profesional creado');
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
    if (!confirm('¿Eliminar este profesional?')) return;
    try {
      await profesionalesService.remove(id);
      toast.success('Eliminado');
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

  const filtrados = filtroClinica ? profesionales.filter(p => String(p.clinica_id) === filtroClinica) : profesionales;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profesionales</h1>
          <p className="text-gray-500 text-sm">{profesionales.length} profesionales registrados</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={18} /> Nuevo profesional</button>
      </div>

      {/* Filtro */}
      <div className="mb-4 flex gap-2 flex-wrap">
        <button onClick={() => setFiltroClinica('')} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${!filtroClinica ? 'bg-primary-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Todas</button>
        {clinicas.map(c => (
          <button key={c.id} onClick={() => setFiltroClinica(String(c.id))} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${filtroClinica === String(c.id) ? 'bg-primary-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{c.nombre}</button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 size={36} className="animate-spin text-primary-600" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Profesional</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Especialidad</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Clínica</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Estado</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtrados.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">Dr/a. {p.nombre} {p.apellido}</div>
                    {p.matricula && <div className="text-xs text-gray-500">{p.matricula}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell">{p.especialidad?.nombre || '—'}</td>
                  <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">{p.clinica?.nombre || '—'}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.activo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{p.activo ? 'Activo' : 'Inactivo'}</span>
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
        <Modal title={editing ? 'Editar profesional' : 'Nuevo profesional'} onClose={closeModal}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Nombre *</label>
                <input {...register('nombre', { required: 'Requerido' })} className="input-field" placeholder="Nombre" />
                {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
              </div>
              <div>
                <label className="label">Apellido *</label>
                <input {...register('apellido', { required: 'Requerido' })} className="input-field" placeholder="Apellido" />
                {errors.apellido && <p className="text-red-500 text-xs mt-1">{errors.apellido.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Clínica *</label>
                <select {...register('clinica_id', { required: 'Requerido' })} className="input-field">
                  <option value="">Seleccionar...</option>
                  {clinicas.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
                {errors.clinica_id && <p className="text-red-500 text-xs mt-1">{errors.clinica_id.message}</p>}
              </div>
              <div>
                <label className="label">Especialidad *</label>
                <select {...register('especialidad_id', { required: 'Requerido' })} className="input-field">
                  <option value="">Seleccionar...</option>
                  {especialidades.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
                </select>
                {errors.especialidad_id && <p className="text-red-500 text-xs mt-1">{errors.especialidad_id.message}</p>}
              </div>
            </div>
            <div>
              <label className="label">Matrícula</label>
              <input {...register('matricula')} className="input-field" placeholder="Ej: MP 12345" />
            </div>
            <div>
              <label className="label">Descripción</label>
              <textarea {...register('descripcion')} className="input-field resize-none" rows={2} />
            </div>

            {/* Horarios */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="label mb-0">Horarios de atención</label>
                <button type="button" onClick={() => append({ dia_semana: 1, hora_inicio: '09:00', hora_fin: '13:00' })} className="text-primary-700 text-xs font-medium flex items-center gap-1 hover:text-primary-900">
                  <PlusCircle size={14} /> Agregar horario
                </button>
              </div>
              <div className="space-y-2">
                {fields.map((field, i) => (
                  <div key={field.id} className="flex items-center gap-2">
                    <select {...register(`horarios.${i}.dia_semana`)} className="input-field flex-1 text-sm py-1.5">
                      {DIAS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                    </select>
                    <input {...register(`horarios.${i}.hora_inicio`)} type="time" className="input-field w-28 text-sm py-1.5" />
                    <span className="text-gray-400 text-sm">–</span>
                    <input {...register(`horarios.${i}.hora_fin`)} type="time" className="input-field w-28 text-sm py-1.5" />
                    <button type="button" onClick={() => remove(i)} className="p-1 text-red-500 hover:text-red-700"><X size={16} /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Foto */}
            <div>
              <label className="label">Foto del profesional</label>
              {preview && <img src={preview} className="w-20 h-20 rounded-full object-cover mb-2" />}
              <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-3 hover:border-primary-400 transition-colors">
                <ImagePlus size={18} className="text-gray-400" />
                <span className="text-sm text-gray-500">{watchFoto?.[0]?.name || 'Seleccionar imagen'}</span>
                <input {...register('foto')} type="file" accept="image/*" className="hidden" />
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input {...register('activo')} type="checkbox" id="activo" className="w-4 h-4 rounded" />
              <label htmlFor="activo" className="text-sm font-medium text-gray-700">Activo (visible en el sitio)</label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="btn-secondary">Cancelar</button>
              <button type="submit" disabled={saving} className="btn-primary">
                {saving && <Loader2 size={16} className="animate-spin" />}
                {editing ? 'Guardar cambios' : 'Crear profesional'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
