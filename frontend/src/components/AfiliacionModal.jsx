import { useForm } from 'react-hook-form';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { X, Loader2, UserPlus, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function AfiliacionModal({ onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [saving, setSaving] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      await api.post('/afiliacion', data);
      setEnviado(true);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al enviar. Intentá por WhatsApp.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-4 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-primary-900 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <UserPlus size={22} className="text-primary-200" />
            <div>
              <h2 className="font-bold text-white text-lg">Formulario de Afiliación</h2>
              <p className="text-primary-300 text-xs">SEC Necochea</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-primary-700 text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="px-6 py-5 overflow-y-auto max-h-[75vh]">
          {enviado ? (
            <div className="text-center py-10">
              <CheckCircle2 size={56} className="text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">¡Solicitud enviada!</h3>
              <p className="text-gray-600 mb-1">Recibimos tu solicitud de afiliación.</p>
              <p className="text-gray-500 text-sm">En los próximos días nos comunicaremos con vos para completar el proceso.</p>
              <button onClick={onClose} className="btn-primary mt-6">Cerrar</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Nombre *</label>
                  <input {...register('nombre', { required: 'Requerido' })} className="input-field" placeholder="Tu nombre" />
                  {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre.message}</p>}
                </div>
                <div>
                  <label className="label">Apellido *</label>
                  <input {...register('apellido', { required: 'Requerido' })} className="input-field" placeholder="Tu apellido" />
                  {errors.apellido && <p className="text-red-500 text-xs mt-1">{errors.apellido.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">DNI *</label>
                  <input {...register('dni', { required: 'Requerido', pattern: { value: /^\d{7,8}$/, message: 'DNI inválido' } })} className="input-field" placeholder="Ej: 30123456" maxLength={8} />
                  {errors.dni && <p className="text-red-500 text-xs mt-1">{errors.dni.message}</p>}
                </div>
                <div>
                  <label className="label">Fecha de nacimiento</label>
                  <input {...register('fechaNacimiento')} type="date" className="input-field" />
                </div>
              </div>

              <div>
                <label className="label">Domicilio</label>
                <input {...register('domicilio')} className="input-field" placeholder="Calle, número, localidad" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Teléfono *</label>
                  <input {...register('telefono', { required: 'Requerido' })} className="input-field" placeholder="Ej: 2262-XXXXXX" />
                  {errors.telefono && <p className="text-red-500 text-xs mt-1">{errors.telefono.message}</p>}
                </div>
                <div>
                  <label className="label">Email *</label>
                  <input {...register('email', { required: 'Requerido', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Email inválido' } })} className="input-field" placeholder="tu@email.com" type="email" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="label">Empresa / Empleador</label>
                <input {...register('empresa')} className="input-field" placeholder="Nombre del comercio o empresa donde trabajás" />
              </div>

              <div>
                <label className="label">Categoría laboral</label>
                <select {...register('categoria')} className="input-field">
                  <option value="">Seleccioná tu categoría (opcional)</option>
                  <option>Cajero/a</option>
                  <option>Repositor/a</option>
                  <option>Vendedor/a</option>
                  <option>Administrativo/a</option>
                  <option>Supervisor/a</option>
                  <option>Encargado/a</option>
                  <option>Otra</option>
                </select>
              </div>

              <div>
                <label className="label">Observaciones</label>
                <textarea {...register('observaciones')} className="input-field resize-none" rows={2} placeholder="Alguna consulta o comentario adicional..." />
              </div>

              <p className="text-xs text-gray-400">
                Al enviar este formulario, el sindicato recibirá tus datos para iniciar el proceso de afiliación. También recibirás un email de confirmación.
              </p>

              <div className="flex justify-end gap-3 pt-1">
                <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? <><Loader2 size={16} className="animate-spin" /> Enviando...</> : <><UserPlus size={16} /> Enviar solicitud</>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
