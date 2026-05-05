const express = require('express');
const router = express.Router();
const medicaoController = require('../controllers/medicaoController');

// Rota para cadastrar e calcular uma nova medição (POST)
router.post('/medicoes', medicaoController.criarMedicao);

// Rota para listar todas as medições salvas (GET)
router.get('/medicoes', medicaoController.listarMedicoes);

module.exports = router;