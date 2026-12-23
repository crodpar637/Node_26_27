// notasRoutes.js
const express = require('express');
const router = express.Router();
const notasController = require('../controllers/notasController');

router.get('/', notasController.getAllNotas);
// router.get('/:id', notasController.getNotasById);
// router.post('/', notasController.createNotas);
// router.put('/:id', notasController.updateNotas);
// router.delete('/:id', notasController.deleteNotas);

module.exports = router;