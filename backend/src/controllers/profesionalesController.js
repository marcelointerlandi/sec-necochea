const { Profesional, Horario, Especialidad, Clinica } = require('../models');
const path = require('path');
const fs = require('fs');

const DIAS = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const getAll = async (req, res) => {
  try {
    const where = {};
    if (req.query.clinica_id) where.clinica_id = req.query.clinica_id;
    if (req.query.activo !== undefined) where.activo = req.query.activo === 'true';
    const profesionales = await Profesional.findAll({
      where,
      include: [
        { model: Especialidad, as: 'especialidad' },
        { model: Clinica, as: 'clinica', attributes: ['id', 'nombre', 'tipo'] },
        { model: Horario, as: 'horarios', order: [['dia_semana', 'ASC']] },
      ],
      order: [['apellido', 'ASC']],
    });
    res.json(profesionales);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener profesionales' });
  }
};

const getOne = async (req, res) => {
  try {
    const prof = await Profesional.findByPk(req.params.id, {
      include: [
        { model: Especialidad, as: 'especialidad' },
        { model: Clinica, as: 'clinica' },
        { model: Horario, as: 'horarios', order: [['dia_semana', 'ASC']] },
      ],
    });
    if (!prof) return res.status(404).json({ error: 'Profesional no encontrado' });
    res.json(prof);
  } catch {
    res.status(500).json({ error: 'Error al obtener profesional' });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, apellido, matricula, descripcion, clinica_id, especialidad_id, activo, horarios } = req.body;
    if (!nombre || !apellido || !clinica_id || !especialidad_id) {
      return res.status(400).json({ error: 'Nombre, apellido, clínica y especialidad son requeridos' });
    }
    const foto = req.file ? req.file.filename : null;
    const prof = await Profesional.create({ nombre, apellido, matricula, descripcion, clinica_id, especialidad_id, foto, activo: activo !== 'false' });
    if (horarios) {
      const parsedHorarios = typeof horarios === 'string' ? JSON.parse(horarios) : horarios;
      for (const h of parsedHorarios) {
        await Horario.create({ profesional_id: prof.id, ...h });
      }
    }
    const result = await Profesional.findByPk(prof.id, {
      include: [{ model: Especialidad, as: 'especialidad' }, { model: Horario, as: 'horarios' }],
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear profesional' });
  }
};

const update = async (req, res) => {
  try {
    const prof = await Profesional.findByPk(req.params.id);
    if (!prof) return res.status(404).json({ error: 'Profesional no encontrado' });
    const { nombre, apellido, matricula, descripcion, clinica_id, especialidad_id, activo, horarios } = req.body;
    if (req.file && prof.foto) {
      const oldPath = path.join(__dirname, '../../uploads', prof.foto);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    const foto = req.file ? req.file.filename : prof.foto;
    await prof.update({ nombre, apellido, matricula, descripcion, clinica_id, especialidad_id, foto, activo: activo !== 'false' });
    if (horarios) {
      const parsedHorarios = typeof horarios === 'string' ? JSON.parse(horarios) : horarios;
      await Horario.destroy({ where: { profesional_id: prof.id } });
      for (const h of parsedHorarios) {
        await Horario.create({ profesional_id: prof.id, ...h });
      }
    }
    const result = await Profesional.findByPk(prof.id, {
      include: [{ model: Especialidad, as: 'especialidad' }, { model: Horario, as: 'horarios' }],
    });
    res.json(result);
  } catch {
    res.status(500).json({ error: 'Error al actualizar profesional' });
  }
};

const remove = async (req, res) => {
  try {
    const prof = await Profesional.findByPk(req.params.id);
    if (!prof) return res.status(404).json({ error: 'Profesional no encontrado' });
    if (prof.foto) {
      const filePath = path.join(__dirname, '../../uploads', prof.foto);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Horario.destroy({ where: { profesional_id: prof.id } });
    await prof.destroy();
    res.json({ message: 'Profesional eliminado' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar profesional' });
  }
};

module.exports = { getAll, getOne, create, update, remove };
