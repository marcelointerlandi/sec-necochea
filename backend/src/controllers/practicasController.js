const { Practica, Clinica } = require('../models');

const getAll = async (req, res) => {
  try {
    const where = {};
    if (req.query.clinica_id) where.clinica_id = req.query.clinica_id;
    if (req.query.activa !== undefined) where.activa = req.query.activa === 'true';
    const practicas = await Practica.findAll({
      where,
      include: [{ model: Clinica, as: 'clinica', attributes: ['id', 'nombre', 'tipo'] }],
      order: [['nombre', 'ASC']],
    });
    res.json(practicas);
  } catch {
    res.status(500).json({ error: 'Error al obtener prácticas' });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, descripcion, clinica_id, activa } = req.body;
    if (!nombre || !clinica_id) return res.status(400).json({ error: 'Nombre y clínica son requeridos' });
    const practica = await Practica.create({ nombre, descripcion, clinica_id, activa: activa !== 'false' });
    res.status(201).json(practica);
  } catch {
    res.status(500).json({ error: 'Error al crear práctica' });
  }
};

const update = async (req, res) => {
  try {
    const practica = await Practica.findByPk(req.params.id);
    if (!practica) return res.status(404).json({ error: 'Práctica no encontrada' });
    const { nombre, descripcion, clinica_id, activa } = req.body;
    await practica.update({ nombre, descripcion, clinica_id, activa: activa !== 'false' });
    res.json(practica);
  } catch {
    res.status(500).json({ error: 'Error al actualizar práctica' });
  }
};

const remove = async (req, res) => {
  try {
    const practica = await Practica.findByPk(req.params.id);
    if (!practica) return res.status(404).json({ error: 'Práctica no encontrada' });
    await practica.destroy();
    res.json({ message: 'Práctica eliminada' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar práctica' });
  }
};

module.exports = { getAll, create, update, remove };
