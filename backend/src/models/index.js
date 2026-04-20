const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AdminUser = sequelize.define('AdminUser', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  email: { type: DataTypes.STRING(200), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'superadmin'), allowNull: false, defaultValue: 'admin' },
}, { tableName: 'admin_users' });

const Actividad = sequelize.define('Actividad', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING(255), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  foto: { type: DataTypes.STRING(500) },
  fecha: { type: DataTypes.DATEONLY },
  destacada: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'actividades' });

const Clinica = sequelize.define('Clinica', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(255), allowNull: false },
  tipo: { type: DataTypes.ENUM('centro', 'playa'), allowNull: false },
  direccion: { type: DataTypes.STRING(500) },
  telefono: { type: DataTypes.STRING(50) },
  whatsapp: { type: DataTypes.STRING(50) },
  descripcion: { type: DataTypes.TEXT },
  horario_atencion: { type: DataTypes.STRING(255) },
}, { tableName: 'clinicas', timestamps: false });

const Especialidad = sequelize.define('Especialidad', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(255), allowNull: false },
  icono: { type: DataTypes.STRING(100), defaultValue: '🏥' },
}, { tableName: 'especialidades', timestamps: false });

const Profesional = sequelize.define('Profesional', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  apellido: { type: DataTypes.STRING(100), allowNull: false },
  matricula: { type: DataTypes.STRING(100) },
  foto: { type: DataTypes.STRING(500) },
  descripcion: { type: DataTypes.TEXT },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'profesionales' });

const Horario = sequelize.define('Horario', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  dia_semana: { type: DataTypes.TINYINT, allowNull: false, comment: '1=Lunes, 7=Domingo' },
  hora_inicio: { type: DataTypes.TIME, allowNull: false },
  hora_fin: { type: DataTypes.TIME, allowNull: false },
}, { tableName: 'horarios', timestamps: false });

const Practica = sequelize.define('Practica', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(255), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  activa: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'practicas' });

const Beneficio = sequelize.define('Beneficio', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  emoji: { type: DataTypes.STRING(10), defaultValue: '⭐' },
  titulo: { type: DataTypes.STRING(255), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  orden: { type: DataTypes.INTEGER, defaultValue: 0 },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'beneficios', timestamps: false });

const GaleriaFoto = sequelize.define('GaleriaFoto', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  url: { type: DataTypes.STRING(500), allowNull: false },
  titulo: { type: DataTypes.STRING(255), defaultValue: '' },
  orden: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'galeria_fotos' });

// Associations
Clinica.hasMany(Profesional, { foreignKey: 'clinica_id', as: 'profesionales' });
Profesional.belongsTo(Clinica, { foreignKey: 'clinica_id', as: 'clinica' });

Especialidad.hasMany(Profesional, { foreignKey: 'especialidad_id', as: 'profesionales' });
Profesional.belongsTo(Especialidad, { foreignKey: 'especialidad_id', as: 'especialidad' });

Profesional.hasMany(Horario, { foreignKey: 'profesional_id', as: 'horarios', onDelete: 'CASCADE' });
Horario.belongsTo(Profesional, { foreignKey: 'profesional_id', as: 'profesional' });

Clinica.hasMany(Practica, { foreignKey: 'clinica_id', as: 'practicas' });
Practica.belongsTo(Clinica, { foreignKey: 'clinica_id', as: 'clinica' });

module.exports = { sequelize, AdminUser, Actividad, Clinica, Especialidad, Profesional, Horario, Practica, GaleriaFoto, Beneficio };
