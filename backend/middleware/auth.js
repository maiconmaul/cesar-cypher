const jwt = require('jsonwebtoken');

/**
 * Middleware de autenticação JWT
 */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      error: 'Token de acesso não fornecido',
      message: 'É necessário fazer login para acessar este recurso'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ 
        error: 'Token inválido ou expirado',
        message: 'Faça login novamente'
      });
    }

    req.user = user;
    next();
  });
};

module.exports = {
  authenticateToken
};

