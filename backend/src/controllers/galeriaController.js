const { GaleriaFoto } = require('../models');
const path = require('path');
const fs = require('fs');

const getAll = async (req, res) => {
  try {
    const fotos = await GaleriaFoto.findAll({ order: [['orden', 'ASC'], ['createdAt', 'ASC']] });
    res.json(fotos);
  } catch {
    res.status(500).json({ error: 'Error al obtener galería' });
  }
};

const create = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'La foto es requerida' });
    const count = await GaleriaFoto.count();
    if (count >= 15) return res.status(400).json({ error: 'Máximo 15 fotos en la galería' });
    const { titulo } = req.body;
    const orden = parseInt(req.body.orden) || count;
    const foto = await GaleriaFoto.create({ url: req.file.filename, titulo: titulo || '', orden });
    res.status(201).json(foto);
  } catch {
    res.status(500).json({ error: 'Error al crear foto' });
  }
};

const update = async (req, res) => {
  try {
    const foto = await GaleriaFoto.findByPk(req.params.id);
    if (!foto) return res.status(404).json({ error: 'Foto no encontrada' });
    const { titulo, orden } = req.body;
    if (req.file && foto.url) {
      const oldPath = path.join(__dirname, '../../uploads', foto.url);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    const url = req.file ? req.file.filename : foto.url;
    await foto.update({ url, titulo: titulo ?? foto.titulo, orden: orden !== undefined ? parseInt(orden) : foto.orden });
    res.json(foto);
  } catch {
    res.status(500).json({ error: 'Error al actualizar foto' });
  }
};

const remove = async (req, res) => {
  try {
    const foto = await GaleriaFoto.findByPk(req.params.id);
    if (!foto) return res.status(404).json({ error: 'Foto no encontrada' });
    const filePath = path.join(__dirname, '../../uploads', foto.url);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await foto.destroy();
    res.json({ message: 'Foto eliminada' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar foto' });
  }
};

module.exports = { getAll, create, update, remove };
