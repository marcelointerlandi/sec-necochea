const { Beneficio } = require('../models');

const getAll = async (req, res) => {
  try {
    const where = req.query.activo !== undefined ? { activo: req.query.activo === 'true' } : {};
    const beneficios = await Beneficio.findAll({ where, order: [['orden', 'ASC'], ['id', 'ASC']] });
    res.json(beneficios);
  } catch {
    res.status(500).json({ error: 'Error al obtener beneficios' });
  }
};

const create = async (req, res) => {
  try {
    const { emoji, titulo, descripcion, orden, activo } = req.body;
    if (!titulo) return res.status(400).json({ error: 'El título es requerido' });
    const b = await Beneficio.create({ emoji, titulo, descripcion, orden, activo });
    res.status(201).json(b);
  } catch {
    res.status(500).json({ error: 'Error al crear beneficio' });
  }
};

const update = async (req, res) => {
  try {
    const b = await Beneficio.findByPk(req.params.id);
    if (!b) return res.status(404).json({ error: 'Beneficio no encontrado' });
    await b.update(req.body);
    res.json(b);
  } catch {
    res.status(500).json({ error: 'Error al actualizar beneficio' });
  }
};

const remove = async (req, res) => {
  try {
    const b = await Beneficio.findByPk(req.params.id);
    if (!b) return res.status(404).json({ error: 'Beneficio no encontrado' });
    await b.destroy();
    res.json({ message: 'Beneficio eliminado' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar beneficio' });
  }
};

module.exports = { getAll, create, update, remove };
