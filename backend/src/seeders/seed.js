require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const bcrypt = require('bcryptjs');
const { sequelize, AdminUser, Clinica, Especialidad, Profesional, Horario, Practica, Actividad, GaleriaFoto, Beneficio } = require('../models');

const DIAS = { lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6 };

async function seed() {
  await sequelize.authenticate();
  await sequelize.sync({ force: true });
  console.log('📦 Base de datos limpiada y sincronizada');

  // Usuarios
  const hashAdmin = await bcrypt.hash('sec2026admin', 10);
  await AdminUser.create({ username: 'admin', email: 'admin@secnecochea.com', password_hash: hashAdmin, role: 'admin' });

  const hashSuper = await bcrypt.hash('sec2026super', 10);
  await AdminUser.create({ username: 'superadmin', email: 'superadmin@secnecochea.com', password_hash: hashSuper, role: 'superadmin' });
  console.log('👤 Admin creado: admin / sec2026admin');
  console.log('👤 SuperAdmin creado: superadmin / sec2026super');

  // Clínicas
  const centro = await Clinica.create({
    nombre: 'Clínica Penovi Centro',
    tipo: 'centro',
    direccion: 'Av. 59 N° 3302, Necochea',
    telefono: '02262-420000',
    whatsapp: '5492262XXXXXX',
    descripcion: 'Nuestra clínica del centro con amplia cobertura en todas las especialidades.',
    horario_atencion: 'Lunes a Viernes 7:00 a 20:00 | Sábados 7:00 a 13:00',
  });
  const playa = await Clinica.create({
    nombre: 'Clínica Penovi Playa',
    tipo: 'playa',
    direccion: 'Calle 96 N° 400, Necochea',
    telefono: '02262-431000',
    whatsapp: '5492262YYYYYY',
    descripcion: 'Sucursal zona playa, más cerca de nuestros afiliados del sector costero.',
    horario_atencion: 'Lunes a Viernes 8:00 a 19:00 | Sábados 8:00 a 12:00',
  });
  console.log('🏥 Clínicas creadas');

  // Especialidades
  const espData = [
    { nombre: 'Medicina General', icono: '🩺' },
    { nombre: 'Pediatría', icono: '👶' },
    { nombre: 'Cardiología', icono: '❤️' },
    { nombre: 'Ginecología', icono: '🌸' },
    { nombre: 'Traumatología', icono: '🦴' },
    { nombre: 'Odontología', icono: '🦷' },
    { nombre: 'Kinesiología', icono: '💪' },
    { nombre: 'Oftalmología', icono: '👁️' },
  ];
  const esps = {};
  for (const e of espData) {
    esps[e.nombre] = await Especialidad.create(e);
  }
  console.log('📋 Especialidades creadas');

  // Función auxiliar para crear horarios
  const crearHorarios = async (profesionalId, horariosList) => {
    for (const h of horariosList) {
      await Horario.create({ profesional_id: profesionalId, dia_semana: DIAS[h.dia], hora_inicio: h.desde, hora_fin: h.hasta });
    }
  };

  // ─── CLÍNICA CENTRO ───────────────────────────────────────────────────────
  // Medicina General - Centro
  const mg1 = await Profesional.create({ nombre: 'Carlos', apellido: 'Rodríguez', matricula: 'MP 12345', clinica_id: centro.id, especialidad_id: esps['Medicina General'].id, descripcion: 'Médico generalista con 20 años de experiencia.' });
  await crearHorarios(mg1.id, [{ dia: 'lunes', desde: '08:00', hasta: '12:00' }, { dia: 'miercoles', desde: '08:00', hasta: '12:00' }, { dia: 'viernes', desde: '08:00', hasta: '12:00' }]);

  const mg2 = await Profesional.create({ nombre: 'Ana', apellido: 'Giménez', matricula: 'MP 23456', clinica_id: centro.id, especialidad_id: esps['Medicina General'].id });
  await crearHorarios(mg2.id, [{ dia: 'martes', desde: '14:00', hasta: '18:00' }, { dia: 'jueves', desde: '14:00', hasta: '18:00' }]);

  const mg3 = await Profesional.create({ nombre: 'Roberto', apellido: 'Sánchez', matricula: 'MP 34567', clinica_id: centro.id, especialidad_id: esps['Medicina General'].id });
  await crearHorarios(mg3.id, [{ dia: 'lunes', desde: '14:00', hasta: '18:00' }, { dia: 'viernes', desde: '14:00', hasta: '18:00' }]);

  // Pediatría - Centro
  const pe1 = await Profesional.create({ nombre: 'Marcela', apellido: 'Fernández', matricula: 'MP 45678', clinica_id: centro.id, especialidad_id: esps['Pediatría'].id, descripcion: 'Pediatra especializada en recién nacidos y lactantes.' });
  await crearHorarios(pe1.id, [{ dia: 'lunes', desde: '09:00', hasta: '13:00' }, { dia: 'miercoles', desde: '09:00', hasta: '13:00' }, { dia: 'viernes', desde: '09:00', hasta: '13:00' }]);

  const pe2 = await Profesional.create({ nombre: 'Diego', apellido: 'López', matricula: 'MP 56789', clinica_id: centro.id, especialidad_id: esps['Pediatría'].id });
  await crearHorarios(pe2.id, [{ dia: 'martes', desde: '09:00', hasta: '13:00' }, { dia: 'jueves', desde: '09:00', hasta: '13:00' }, { dia: 'sabado', desde: '08:00', hasta: '12:00' }]);

  const pe3 = await Profesional.create({ nombre: 'Verónica', apellido: 'Martínez', matricula: 'MP 67890', clinica_id: centro.id, especialidad_id: esps['Pediatría'].id });
  await crearHorarios(pe3.id, [{ dia: 'lunes', desde: '15:00', hasta: '19:00' }, { dia: 'miercoles', desde: '15:00', hasta: '19:00' }]);

  // Cardiología - Centro
  const ca1 = await Profesional.create({ nombre: 'Hugo', apellido: 'Peralta', matricula: 'MP 78901', clinica_id: centro.id, especialidad_id: esps['Cardiología'].id, descripcion: 'Cardiólogo con subespecialidad en ecocardiografía.' });
  await crearHorarios(ca1.id, [{ dia: 'martes', desde: '10:00', hasta: '14:00' }, { dia: 'jueves', desde: '10:00', hasta: '14:00' }]);

  const ca2 = await Profesional.create({ nombre: 'Laura', apellido: 'Acosta', matricula: 'MP 89012', clinica_id: centro.id, especialidad_id: esps['Cardiología'].id });
  await crearHorarios(ca2.id, [{ dia: 'lunes', desde: '10:00', hasta: '14:00' }, { dia: 'viernes', desde: '10:00', hasta: '14:00' }]);

  const ca3 = await Profesional.create({ nombre: 'Sergio', apellido: 'Medina', matricula: 'MP 90123', clinica_id: centro.id, especialidad_id: esps['Cardiología'].id });
  await crearHorarios(ca3.id, [{ dia: 'miercoles', desde: '14:00', hasta: '18:00' }]);

  // Ginecología - Centro
  const gi1 = await Profesional.create({ nombre: 'Silvia', apellido: 'Torres', matricula: 'MP 11223', clinica_id: centro.id, especialidad_id: esps['Ginecología'].id });
  await crearHorarios(gi1.id, [{ dia: 'lunes', desde: '08:00', hasta: '12:00' }, { dia: 'miercoles', desde: '08:00', hasta: '12:00' }, { dia: 'viernes', desde: '08:00', hasta: '12:00' }]);

  const gi2 = await Profesional.create({ nombre: 'Patricia', apellido: 'Ríos', matricula: 'MP 22334', clinica_id: centro.id, especialidad_id: esps['Ginecología'].id });
  await crearHorarios(gi2.id, [{ dia: 'martes', desde: '14:00', hasta: '18:00' }, { dia: 'jueves', desde: '14:00', hasta: '18:00' }]);

  const gi3 = await Profesional.create({ nombre: 'Claudia', apellido: 'Villalba', matricula: 'MP 33445', clinica_id: centro.id, especialidad_id: esps['Ginecología'].id });
  await crearHorarios(gi3.id, [{ dia: 'sabado', desde: '09:00', hasta: '13:00' }]);

  // Odontología - Centro
  const od1 = await Profesional.create({ nombre: 'Matías', apellido: 'García', matricula: 'MO 44556', clinica_id: centro.id, especialidad_id: esps['Odontología'].id });
  await crearHorarios(od1.id, [{ dia: 'lunes', desde: '09:00', hasta: '13:00' }, { dia: 'jueves', desde: '09:00', hasta: '13:00' }]);

  const od2 = await Profesional.create({ nombre: 'Florencia', apellido: 'Ruiz', matricula: 'MO 55667', clinica_id: centro.id, especialidad_id: esps['Odontología'].id });
  await crearHorarios(od2.id, [{ dia: 'martes', desde: '09:00', hasta: '13:00' }, { dia: 'viernes', desde: '09:00', hasta: '13:00' }]);

  const od3 = await Profesional.create({ nombre: 'Nicolás', apellido: 'Álvarez', matricula: 'MO 66778', clinica_id: centro.id, especialidad_id: esps['Odontología'].id });
  await crearHorarios(od3.id, [{ dia: 'miercoles', desde: '14:00', hasta: '18:00' }, { dia: 'sabado', desde: '09:00', hasta: '12:00' }]);

  // ─── CLÍNICA PLAYA ────────────────────────────────────────────────────────
  // Medicina General - Playa
  const mgp1 = await Profesional.create({ nombre: 'Julián', apellido: 'Castro', matricula: 'MP 77889', clinica_id: playa.id, especialidad_id: esps['Medicina General'].id });
  await crearHorarios(mgp1.id, [{ dia: 'lunes', desde: '08:00', hasta: '12:00' }, { dia: 'miercoles', desde: '08:00', hasta: '12:00' }, { dia: 'viernes', desde: '08:00', hasta: '12:00' }]);

  const mgp2 = await Profesional.create({ nombre: 'Beatriz', apellido: 'Morales', matricula: 'MP 88990', clinica_id: playa.id, especialidad_id: esps['Medicina General'].id });
  await crearHorarios(mgp2.id, [{ dia: 'martes', desde: '14:00', hasta: '18:00' }, { dia: 'jueves', desde: '14:00', hasta: '18:00' }]);

  const mgp3 = await Profesional.create({ nombre: 'Federico', apellido: 'Ibáñez', matricula: 'MP 99001', clinica_id: playa.id, especialidad_id: esps['Medicina General'].id });
  await crearHorarios(mgp3.id, [{ dia: 'lunes', desde: '14:00', hasta: '18:00' }, { dia: 'sabado', desde: '08:00', hasta: '12:00' }]);

  // Traumatología - Playa
  const tr1 = await Profesional.create({ nombre: 'Hernán', apellido: 'Suárez', matricula: 'MP 10112', clinica_id: playa.id, especialidad_id: esps['Traumatología'].id });
  await crearHorarios(tr1.id, [{ dia: 'martes', desde: '09:00', hasta: '13:00' }, { dia: 'jueves', desde: '09:00', hasta: '13:00' }]);

  const tr2 = await Profesional.create({ nombre: 'Gustavo', apellido: 'Benítez', matricula: 'MP 20223', clinica_id: playa.id, especialidad_id: esps['Traumatología'].id });
  await crearHorarios(tr2.id, [{ dia: 'lunes', desde: '10:00', hasta: '14:00' }, { dia: 'viernes', desde: '10:00', hasta: '14:00' }]);

  const tr3 = await Profesional.create({ nombre: 'Alejandra', apellido: 'Núñez', matricula: 'MP 30334', clinica_id: playa.id, especialidad_id: esps['Traumatología'].id });
  await crearHorarios(tr3.id, [{ dia: 'miercoles', desde: '14:00', hasta: '18:00' }, { dia: 'sabado', desde: '09:00', hasta: '12:00' }]);

  // Kinesiología - Playa
  const ki1 = await Profesional.create({ nombre: 'Luciana', apellido: 'Pacheco', matricula: 'ML 40445', clinica_id: playa.id, especialidad_id: esps['Kinesiología'].id });
  await crearHorarios(ki1.id, [{ dia: 'lunes', desde: '08:00', hasta: '12:00' }, { dia: 'miercoles', desde: '08:00', hasta: '12:00' }, { dia: 'viernes', desde: '08:00', hasta: '12:00' }]);

  const ki2 = await Profesional.create({ nombre: 'Rodrigo', apellido: 'Vargas', matricula: 'ML 50556', clinica_id: playa.id, especialidad_id: esps['Kinesiología'].id });
  await crearHorarios(ki2.id, [{ dia: 'martes', desde: '09:00', hasta: '13:00' }, { dia: 'jueves', desde: '09:00', hasta: '13:00' }]);

  const ki3 = await Profesional.create({ nombre: 'Camila', apellido: 'Espinoza', matricula: 'ML 60667', clinica_id: playa.id, especialidad_id: esps['Kinesiología'].id });
  await crearHorarios(ki3.id, [{ dia: 'lunes', desde: '14:00', hasta: '18:00' }, { dia: 'miercoles', desde: '14:00', hasta: '18:00' }]);

  // Oftalmología - Playa
  const of1 = await Profesional.create({ nombre: 'Mario', apellido: 'Delgado', matricula: 'MP 70778', clinica_id: playa.id, especialidad_id: esps['Oftalmología'].id });
  await crearHorarios(of1.id, [{ dia: 'miercoles', desde: '09:00', hasta: '13:00' }]);

  const of2 = await Profesional.create({ nombre: 'Sandra', apellido: 'Fuentes', matricula: 'MP 80889', clinica_id: playa.id, especialidad_id: esps['Oftalmología'].id });
  await crearHorarios(of2.id, [{ dia: 'jueves', desde: '14:00', hasta: '18:00' }]);

  const of3 = await Profesional.create({ nombre: 'Ramón', apellido: 'Herrera', matricula: 'MP 90990', clinica_id: playa.id, especialidad_id: esps['Oftalmología'].id });
  await crearHorarios(of3.id, [{ dia: 'sabado', desde: '09:00', hasta: '13:00' }]);

  console.log('👨‍⚕️ Profesionales y horarios creados');

  // Prácticas
  const practicasCentro = [
    { nombre: 'Electrocardiograma (ECG)', descripcion: 'Registro de la actividad eléctrica del corazón.' },
    { nombre: 'Ecografía abdominal', descripcion: 'Diagnóstico por imágenes de órganos abdominales.' },
    { nombre: 'Laboratorio de análisis clínicos', descripcion: 'Extracción y análisis de muestras biológicas.' },
    { nombre: 'Radiología digital', descripcion: 'Estudios radiológicos con tecnología digital.' },
    { nombre: 'Vacunación', descripcion: 'Plan de vacunación para todas las edades.' },
    { nombre: 'Nebulizaciones', descripcion: 'Tratamiento respiratorio ambulatorio.' },
    { nombre: 'Ecografía obstétrica', descripcion: 'Control y seguimiento del embarazo por imágenes.' },
    { nombre: 'Espirometría', descripcion: 'Evaluación de la función pulmonar.' },
  ];
  for (const p of practicasCentro) await Practica.create({ ...p, clinica_id: centro.id });

  const practicasPlaya = [
    { nombre: 'Kinesiología y rehabilitación', descripcion: 'Tratamientos kinesiológicos y recuperación funcional.' },
    { nombre: 'Electrocardiograma (ECG)', descripcion: 'Registro de la actividad eléctrica del corazón.' },
    { nombre: 'Laboratorio de análisis clínicos', descripcion: 'Extracción y análisis de muestras biológicas.' },
    { nombre: 'Inyectables', descripcion: 'Aplicación de medicación inyectable.' },
    { nombre: 'Control de tensión arterial', descripcion: 'Medición y seguimiento de tensión arterial.' },
    { nombre: 'Curaciones', descripcion: 'Atención y cura de heridas ambulatorias.' },
    { nombre: 'Vendajes y yesos', descripcion: 'Inmovilización y contención de lesiones.' },
    { nombre: 'Extracción de puntos', descripcion: 'Retiro de suturas y seguimiento post-quirúrgico.' },
  ];
  for (const p of practicasPlaya) await Practica.create({ ...p, clinica_id: playa.id });

  console.log('🔬 Prácticas creadas');

  // Actividades sindicales de ejemplo (6 destacadas con fotos)
  const actividades = [
    {
      titulo: 'Asamblea General Ordinaria 2026',
      descripcion: 'Se realizó la asamblea anual con la participación de más de 250 afiliados. Se aprobó el presupuesto y se informaron los logros del año. Los delegados expusieron los reclamos sectoriales y se votaron las prioridades para el próximo período. Una jornada histórica para nuestro sindicato.',
      foto: 'https://picsum.photos/seed/sec-asamblea/800/500',
      fecha: '2026-03-15', destacada: true,
    },
    {
      titulo: 'Acuerdo paritario: aumento del 22%',
      descripcion: 'Tras intensas negociaciones paritarias, el sindicato logró un aumento salarial del 22% con cláusula de revisión trimestral. El acuerdo beneficia a todos los trabajadores del comercio de Necochea y la región, consolidando la defensa del salario real de nuestros afiliados.',
      foto: 'https://picsum.photos/seed/sec-paritaria/800/500',
      fecha: '2026-04-01', destacada: true,
    },
    {
      titulo: 'Acto por el Día del Trabajador',
      descripcion: 'El sindicato conmemoró el Día Internacional del Trabajador con un multitudinario acto en la Plaza San Martín. Más de 500 afiliados y sus familias participaron de la marcha por las principales calles de Necochea, reafirmando el compromiso con los derechos laborales.',
      foto: 'https://picsum.photos/seed/sec-1mayo/800/500',
      fecha: '2026-05-01', destacada: true,
    },
    {
      titulo: 'Inauguración del nuevo salón de usos múltiples',
      descripcion: 'El sindicato inauguró el renovado salón de usos múltiples en la sede central. El espacio cuenta con capacidad para 300 personas y tecnología audiovisual de última generación, permitiendo realizar asambleas, capacitaciones y eventos culturales para nuestros afiliados.',
      foto: 'https://picsum.photos/seed/sec-salon/800/500',
      fecha: '2026-04-10', destacada: true,
    },
    {
      titulo: 'Entrega de útiles escolares a hijos de afiliados',
      descripcion: 'Como parte de los beneficios sociales del sindicato, se entregaron kits completos de útiles escolares a más de 300 niños y niñas hijos de afiliados. La actividad se realizó en la sede sindical con gran convocatoria y emoción de las familias participantes.',
      foto: 'https://picsum.photos/seed/sec-utiles/800/500',
      fecha: '2026-03-01', destacada: true,
    },
    {
      titulo: 'Capacitación: Convenio Colectivo de Trabajo',
      descripcion: 'Se realizó una jornada de capacitación sobre el Convenio Colectivo de Trabajo del sector comercial, dirigida a delegados de los principales comercios de la ciudad. Los asistentes recibieron materiales actualizados y se debatieron las cláusulas más relevantes para la defensa de los trabajadores.',
      foto: 'https://picsum.photos/seed/sec-capacitacion/800/500',
      fecha: '2026-02-20', destacada: true,
    },
  ];
  for (const a of actividades) await Actividad.create(a);
  console.log('📰 Actividades sindicales creadas');

  // Galería de fotos (15 fotos)
  const galeriaFotos = [
    { url: 'https://picsum.photos/seed/sec-g1/1200/700', titulo: 'Asamblea general de afiliados', orden: 0 },
    { url: 'https://picsum.photos/seed/sec-g2/1200/700', titulo: 'Acto por el Día del Trabajador', orden: 1 },
    { url: 'https://picsum.photos/seed/sec-g3/1200/700', titulo: 'Firma del acuerdo paritario', orden: 2 },
    { url: 'https://picsum.photos/seed/sec-g4/1200/700', titulo: 'Entrega de útiles escolares', orden: 3 },
    { url: 'https://picsum.photos/seed/sec-g5/1200/700', titulo: 'Inauguración del salón de usos múltiples', orden: 4 },
    { url: 'https://picsum.photos/seed/sec-g6/1200/700', titulo: 'Clínica Penovi Centro', orden: 5 },
    { url: 'https://picsum.photos/seed/sec-g7/1200/700', titulo: 'Clínica Penovi Playa', orden: 6 },
    { url: 'https://picsum.photos/seed/sec-g8/1200/700', titulo: 'Capacitación de delegados sindicales', orden: 7 },
    { url: 'https://picsum.photos/seed/sec-g9/1200/700', titulo: 'Reunión de comisión directiva', orden: 8 },
    { url: 'https://picsum.photos/seed/sec-g10/1200/700', titulo: 'Marcha por los derechos laborales', orden: 9 },
    { url: 'https://picsum.photos/seed/sec-g11/1200/700', titulo: 'Atención en clínica sindical', orden: 10 },
    { url: 'https://picsum.photos/seed/sec-g12/1200/700', titulo: 'Festejo aniversario del sindicato', orden: 11 },
    { url: 'https://picsum.photos/seed/sec-g13/1200/700', titulo: 'Jornada deportiva de afiliados', orden: 12 },
    { url: 'https://picsum.photos/seed/sec-g14/1200/700', titulo: 'Sede sindical Necochea', orden: 13 },
    { url: 'https://picsum.photos/seed/sec-g15/1200/700', titulo: 'Actividad cultural para afiliados', orden: 14 },
  ];
  for (const f of galeriaFotos) await GaleriaFoto.create(f);
  console.log('🖼️  Galería de fotos creada (15 fotos)');
  // Beneficios
  const beneficiosData = [
    { emoji: '🏥', titulo: 'Atención médica', descripcion: 'Dos clínicas propias con amplia cobertura de especialidades médicas.', orden: 0 },
    { emoji: '⚖️', titulo: 'Asesoramiento legal', descripcion: 'Consultas laborales gratuitas con abogados especializados en derecho del trabajo.', orden: 1 },
    { emoji: '📚', titulo: 'Capacitación', descripcion: 'Cursos, talleres y jornadas para el desarrollo y crecimiento profesional.', orden: 2 },
    { emoji: '🎓', titulo: 'Becas educativas', descripcion: 'Apoyo económico para hijos de afiliados en etapa primaria, secundaria y universitaria.', orden: 3 },
    { emoji: '💊', titulo: 'Farmacia sindical', descripcion: 'Descuentos exclusivos en medicamentos en farmacias adheridas de la ciudad.', orden: 4 },
    { emoji: '🦷', titulo: 'Odontología', descripcion: 'Atención odontológica integral con aranceles preferenciales para afiliados y familia.', orden: 5 },
    { emoji: '👁️', titulo: 'Óptica', descripcion: 'Cobertura parcial en anteojos y lentes de contacto en ópticas adheridas.', orden: 6 },
    { emoji: '🏖️', titulo: 'Turismo y recreación', descripcion: 'Acceso a colonias de vacaciones, hoteles sindicales y paquetes turísticos con descuento.', orden: 7 },
    { emoji: '🎁', titulo: 'Canasta navideña', descripcion: 'Entrega anual de canasta con productos de primera necesidad para cada afiliado.', orden: 8 },
    { emoji: '🤝', titulo: 'Subsidio por fallecimiento', descripcion: 'Ayuda económica a la familia del afiliado ante el fallecimiento del titular o cónyuge.', orden: 9 },
  ];
  for (const b of beneficiosData) await Beneficio.create(b);
  console.log('⭐ Beneficios creados');

  console.log('\n✅ Seed completado exitosamente');
  console.log('   admin / sec2026admin  (fotos y actividades)');
  console.log('   superadmin / sec2026super  (acceso completo)');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
