const db = require('../database/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Registra um novo usuário
 */
const register = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ 
      error: 'Dados incompletos',
      message: 'Username e password são obrigatórios'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({ 
      error: 'Senha muito curta',
      message: 'A senha deve ter pelo menos 6 caracteres'
    });
  }

  // Verificar se o usuário já existe
  db.get('SELECT id FROM users WHERE username = ?', [username], (err, row) => {
    if (err) {
      return res.status(500).json({ 
        error: 'Erro no servidor',
        message: 'Erro ao verificar usuário'
      });
    }

    if (row) {
      return res.status(409).json({ 
        error: 'Usuário já existe',
        message: 'Este username já está em uso'
      });
    }

    // Hash da senha
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        return res.status(500).json({ 
          error: 'Erro no servidor',
          message: 'Erro ao processar senha'
        });
      }

      // Inserir usuário
      db.run('INSERT INTO users (username, password) VALUES (?, ?)', 
        [username, hashedPassword], 
        function(err) {
          if (err) {
            return res.status(500).json({ 
              error: 'Erro no servidor',
              message: 'Erro ao criar usuário'
            });
          }

          res.status(201).json({ 
            message: 'Usuário criado com sucesso',
            userId: this.lastID
          });
        }
      );
    });
  });
};

/**
 * Autentica um usuário e retorna JWT
 */
const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ 
      error: 'Dados incompletos',
      message: 'Username e password são obrigatórios'
    });
  }

  // Buscar usuário
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ 
        error: 'Erro no servidor',
        message: 'Erro ao buscar usuário'
      });
    }

    if (!user) {
      return res.status(401).json({ 
        error: 'Credenciais inválidas',
        message: 'Username ou senha incorretos'
      });
    }

    // Verificar senha
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        return res.status(500).json({ 
          error: 'Erro no servidor',
          message: 'Erro ao verificar senha'
        });
      }

      if (!isMatch) {
        return res.status(401).json({ 
          error: 'Credenciais inválidas',
          message: 'Username ou senha incorretos'
        });
      }

      // Gerar JWT
      const token = jwt.sign(
        { userId: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({ 
        message: 'Login realizado com sucesso',
        token,
        user: {
          id: user.id,
          username: user.username
        }
      });
    });
  });
};

module.exports = {
  register,
  login
};

