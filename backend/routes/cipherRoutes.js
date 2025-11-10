const express = require('express');
const router = express.Router();
const { encryptMessage, decryptMessage } = require('../controllers/cipherController');
const { authenticateToken } = require('../middleware/auth');

/**
 * @swagger
 * /api/cipher/encrypt:
 *   post:
 *     summary: Criptografa uma mensagem usando a Cifra de César
 *     tags: [Criptografia]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *               - step
 *             properties:
 *               message:
 *                 type: string
 *                 example: "Hello World 123"
 *               step:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Mensagem criptografada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 encryptedMessage:
 *                   type: string
 *                 hash:
 *                   type: string
 *       400:
 *         description: Dados incompletos ou inválidos
 *       401:
 *         description: Não autenticado
 */
router.post('/encrypt', authenticateToken, encryptMessage);

/**
 * @swagger
 * /api/cipher/decrypt:
 *   post:
 *     summary: Descriptografa uma mensagem usando o hash
 *     tags: [Criptografia]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - encryptedMessage
 *               - hash
 *             properties:
 *               encryptedMessage:
 *                 type: string
 *                 example: "Khoor Zruog 456"
 *               hash:
 *                 type: string
 *                 example: "abc123xyz789..."
 *     responses:
 *       200:
 *         description: Mensagem descriptografada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 decryptedMessage:
 *                   type: string
 *       400:
 *         description: Hash já utilizado ou dados inválidos
 *       404:
 *         description: Hash não encontrado
 *       401:
 *         description: Não autenticado
 */
router.post('/decrypt', authenticateToken, decryptMessage);

module.exports = router;

