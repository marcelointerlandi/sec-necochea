const { Actividad } = require('../models');
const path = require('path');
const fs = require('fs');

const getAll = async (req, res) => {
  try {
    const actividades = await Actividad.findAll({ order: [['createdAt', 'DESC']] });
    res.json(actividades);
  } catch {
    res.status(500).json({ error: 'Error al obtener actividades' });
  }
};

const getOne = async (req, res) => {
  try {
    const actividad = await Actividad.findByPk(req.params.id);
    if (!actividad) return res.status(404).json({ error: 'Actividad no encontrada' });
    res.json(actividad);
  } catch {
    res.status(500).json({ error: 'Error al obtener actividad' });
  }
};

const create = async (req, res) => {
  try {
    const { titulo, descripcion, fecha, destacada } = req.body;
    if (!titulo) return res.status(400).json({ error: 'El título es requerido' });
    const foto = req.file ? req.file.filename : null;
    const actividad = await Actividad.create({ titulo, descripcion, fecha, destacada: destacada === 'true', foto });
    res.status(201).json(actividad);
  } catch {
    res.status(500).json({ error: 'Error al crear actividad' });
  }
};

const update = async (req, res) => {
  try {
    const actividad = await Actividad.findByPk(req.params.id);
    if (!actividad) return res.status(404).json({ error: 'Actividad no encontrada' });
    const { titulo, descripcion, fecha, destacada } = req.body;
    if (req.file && actividad.foto) {
      const oldPath = path.join(__dirname, '../../uploads', actividad.foto);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    const foto = req.file ? req.file.filename : actividad.foto;
    await actividad.update({ titulo, descripcion, fecha, destacada: destacada === 'true', foto });
    res.json(actividad);
  } catch {
    res.status(500).json({ error: 'Error al actualizar actividad' });
  }
};

const remove = async (req, res) => {
  try {
    const actividad = await Actividad.findByPk(req.params.id);
    if (!actividad) return res.status(404).json({ error: 'Actividad no encontrada' });
    if (actividad.foto) {
      const filePath = path.join(__dirname, '../../uploads', actividad.foto);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await actividad.destroy();
    res.json({ message: 'Actividad eliminada' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar actividad' });
  }
};

module.exports = { getAll, getOne, create, update, remove };
