const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { requireSuperAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const authCtrl = require('../controllers/authController');
const actividadesCtrl = require('../controllers/actividadesController');
const profesionalesCtrl = require('../controllers/profesionalesController');
const practicasCtrl = require('../controllers/practicasController');
const especialidadesCtrl = require('../controllers/especialidadesController');
const afiliacionCtrl = require('../controllers/afiliacionController');
const clinicasCtrl = require('../controllers/clinicasController');
const galeriaCtrl = require('../controllers/galeriaController');
const beneficiosCtrl = require('../controllers/beneficiosController');

// Afiliación (público)
router.post('/afiliacion', afiliacionCtrl.enviarAfiliacion);

// Auth
router.post('/auth/login', authCtrl.login);
router.get('/auth/me', auth, authCtrl.me);

// Público
router.get('/actividades', actividadesCtrl.getAll);
router.get('/actividades/:id', actividadesCtrl.getOne);
router.get('/profesionales', profesionalesCtrl.getAll);
router.get('/profesionales/:id', profesionalesCtrl.getOne);
router.get('/practicas', practicasCtrl.getAll);
router.get('/especialidades', especialidadesCtrl.getAll);
router.get('/clinicas', clinicasCtrl.getAll);

// Admin - Actividades
router.post('/actividades', auth, upload.single('foto'), actividadesCtrl.create);
router.put('/actividades/:id', auth, upload.single('foto'), actividadesCtrl.update);
router.delete('/actividades/:id', auth, actividadesCtrl.remove);

// SuperAdmin - Profesionales
router.post('/profesionales', auth, requireSuperAdmin, upload.single('foto'), profesionalesCtrl.create);
router.put('/profesionales/:id', auth, requireSuperAdmin, upload.single('foto'), profesionalesCtrl.update);
router.delete('/profesionales/:id', auth, requireSuperAdmin, profesionalesCtrl.remove);

// SuperAdmin - Prácticas
router.post('/practicas', auth, requireSuperAdmin, practicasCtrl.create);
router.put('/practicas/:id', auth, requireSuperAdmin, practicasCtrl.update);
router.delete('/practicas/:id', auth, requireSuperAdmin, practicasCtrl.remove);

// SuperAdmin - Especialidades
router.post('/especialidades', auth, requireSuperAdmin, especialidadesCtrl.create);
router.put('/especialidades/:id', auth, requireSuperAdmin, especialidadesCtrl.update);
router.delete('/especialidades/:id', auth, requireSuperAdmin, especialidadesCtrl.remove);

// SuperAdmin - Clínicas
router.put('/clinicas/:id', auth, requireSuperAdmin, clinicasCtrl.update);

// Beneficios (público para leer, admin para escribir)
router.get('/beneficios', beneficiosCtrl.getAll);
router.post('/beneficios', auth, beneficiosCtrl.create);
router.put('/beneficios/:id', auth, beneficiosCtrl.update);
router.delete('/beneficios/:id', auth, beneficiosCtrl.remove);

// Galería (público para leer, admin para escribir)
router.get('/galeria', galeriaCtrl.getAll);
router.post('/galeria', auth, upload.single('foto'), galeriaCtrl.create);
router.put('/galeria/:id', auth, upload.single('foto'), galeriaCtrl.update);
router.delete('/galeria/:id', auth, galeriaCtrl.remove);

module.exports = router;
