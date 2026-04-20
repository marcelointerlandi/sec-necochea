const { Clinica } = require('../models');

const getAll = async (req, res) => {
  try {
    const clinicas = await Clinica.findAll();
    res.json(clinicas);
  } catch {
    res.status(500).json({ error: 'Error al obtener clínicas' });
  }
};

const update = async (req, res) => {
  try {
    const clinica = await Clinica.findByPk(req.params.id);
    if (!clinica) return res.status(404).json({ error: 'Clínica no encontrada' });
    const { nombre, direccion, telefono, whatsapp, descripcion, horario_atencion } = req.body;
    await clinica.update({ nombre, direccion, telefono, whatsapp, descripcion, horario_atencion });
    res.json(clinica);
  } catch {
    res.status(500).json({ error: 'Error al actualizar clínica' });
  }
};

module.exports = { getAll, update };
