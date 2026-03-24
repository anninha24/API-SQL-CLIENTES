// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const ClienteController = require('../controllers/ClienteController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// Cada rota chama uma função específica do Controller
// ============================================================

// IMPORTANTE: rotas mais específicas devem vir ANTES das genéricas!
// '/email/:email' deve vir antes de '/:id'

// GET /clientes - Listar todos os clientes
router.get('/', ClienteController.listarTodos);

// GET /clientes/email/:email - Buscar cliente por email
router.get('/email/:email', ClienteController.buscarPorEmail);

// GET /clientes/:id - Buscar cliente específico por ID
router.get('/:id', ClienteController.buscarPorId);

// POST /clientes - Criar novo cliente
router.post('/', ClienteController.criar);

// PUT /clientes/:id - Atualizar cliente completo
router.put('/:id', ClienteController.atualizar);

// DELETE /clientes/:id - Deletar cliente
router.delete('/:id', ClienteController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;