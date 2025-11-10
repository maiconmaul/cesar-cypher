# Backend - Sistema de Criptografia Cifra de César

API REST desenvolvida com Node.js e Express para o sistema de criptografia.

## 🚀 Iniciando

```bash
# Instalar dependências
npm install

# Iniciar servidor (desenvolvimento)
npm run dev

# Iniciar servidor (produção)
npm start
```

## 📡 Endpoints

### Autenticação

- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

### Criptografia

- `POST /api/cipher/encrypt` - Criptografar mensagem (requer autenticação)
- `POST /api/cipher/decrypt` - Descriptografar mensagem (requer autenticação)

## 📚 Documentação

Acesse a documentação Swagger em: `http://localhost:3001/api-docs`

## 🔐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend:

```
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
NODE_ENV=development
```

## 🗄️ Banco de Dados

O sistema utiliza SQLite. O banco de dados será criado automaticamente na primeira execução em `database/cesar_cipher.db`.

### Tabelas

- **users**: Armazena informações dos usuários
- **encryption_keys**: Armazena as chaves de criptografia (hash, passo, mensagem criptografada)

