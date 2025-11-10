const db = require('../database/db');
const { encrypt, decrypt, generateHash } = require('../utils/caesarCipher');

/**
 * Criptografa uma mensagem
 */
const encryptMessage = (req, res) => {
  const { message, step } = req.body;
  const userId = req.user.userId;

  if (!message || step === undefined || step === '') {
    return res.status(400).json({ 
      error: 'Dados incompletos',
      message: 'Mensagem e passo são obrigatórios'
    });
  }

  const stepNumber = parseInt(step);
  if (isNaN(stepNumber)) {
    return res.status(400).json({ 
      error: 'Passo inválido',
      message: 'O passo deve ser um número inteiro'
    });
  }

  try {
    // Criptografar mensagem
    const encryptedMessage = encrypt(message, stepNumber);
    
    // Gerar hash único
    const hash = generateHash();

    // Salvar no banco de dados
    db.run(
      'INSERT INTO encryption_keys (hash, step, encrypted_message, user_id, usado) VALUES (?, ?, ?, ?, 0)',
      [hash, stepNumber, encryptedMessage, userId],
      function(err) {
        if (err) {
          return res.status(500).json({ 
            error: 'Erro no servidor',
            message: 'Erro ao salvar chave de criptografia'
          });
        }

        res.json({
          message: 'Mensagem criptografada com sucesso',
          encryptedMessage,
          hash,
          keyId: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(400).json({ 
      error: 'Erro na criptografia',
      message: error.message
    });
  }
};

/**
 * Descriptografa uma mensagem usando o hash
 */
const decryptMessage = (req, res) => {
  const { encryptedMessage, hash } = req.body;

  if (!encryptedMessage || !hash) {
    return res.status(400).json({ 
      error: 'Dados incompletos',
      message: 'Mensagem criptografada e hash são obrigatórios'
    });
  }

  // Buscar chave no banco de dados
  db.get(
    'SELECT * FROM encryption_keys WHERE hash = ?',
    [hash],
    (err, key) => {
      if (err) {
        return res.status(500).json({ 
          error: 'Erro no servidor',
          message: 'Erro ao buscar chave'
        });
      }

      if (!key) {
        return res.status(404).json({ 
          error: 'Hash não encontrado',
          message: 'O hash fornecido não existe no sistema'
        });
      }

      if (key.usado === 1) {
        return res.status(400).json({ 
          error: 'Hash já utilizado',
          message: 'Este hash já foi utilizado e não pode ser usado novamente'
        });
      }

      // Verificar se a mensagem criptografada corresponde
      if (key.encrypted_message !== encryptedMessage) {
        return res.status(400).json({ 
          error: 'Mensagem não corresponde',
          message: 'A mensagem criptografada não corresponde ao hash fornecido'
        });
      }

      try {
        // Descriptografar mensagem
        const decryptedMessage = decrypt(encryptedMessage, key.step);

        // Marcar hash como usado
        db.run(
          'UPDATE encryption_keys SET usado = 1 WHERE id = ?',
          [key.id],
          (err) => {
            if (err) {
              console.error('Erro ao marcar hash como usado:', err);
            }
          }
        );

        res.json({
          message: 'Mensagem descriptografada com sucesso',
          decryptedMessage
        });
      } catch (error) {
        res.status(400).json({ 
          error: 'Erro na descriptografia',
          message: error.message
        });
      }
    }
  );
};

module.exports = {
  encryptMessage,
  decryptMessage
};

