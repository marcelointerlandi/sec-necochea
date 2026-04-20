const { Especialidad } = require('../models');

const getAll = async (req, res) => {
  try {
    const especialidades = await Especialidad.findAll({ order: [['nombre', 'ASC']] });
    res.json(especialidades);
  } catch {
    res.status(500).json({ error: 'Error al obtener especialidades' });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, icono } = req.body;
    if (!nombre) return res.status(400).json({ error: 'El nombre es requerido' });
    const esp = await Especialidad.create({ nombre, icono });
    res.status(201).json(esp);
  } catch {
    res.status(500).json({ error: 'Error al crear especialidad' });
  }
};

const update = async (req, res) => {
  try {
    const esp = await Especialidad.findByPk(req.params.id);
    if (!esp) return res.status(404).json({ error: 'Especialidad no encontrada' });
    await esp.update(req.body);
    res.json(esp);
  } catch {
    res.status(500).json({ error: 'Error al actualizar especialidad' });
  }
};

const remove = async (req, res) => {
  try {
    const esp = await Especialidad.findByPk(req.params.id);
    if (!esp) return res.status(404).json({ error: 'Especialidad no encontrada' });
    await esp.destroy();
    res.json({ message: 'Especialidad eliminada' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar especialidad' });
  }
};

module.exports = { getAll, create, update, remove };
