# Sistema de Criptografia - Cifra de César

Sistema completo de criptografia e descriptografia utilizando a técnica da Cifra de César, desenvolvido com Node.js/Express no backend e React no frontend.

## 📋 Funcionalidades

- ✅ **Tela de Login**: Autenticação de usuários com JWT
- ✅ **Tela de Cadastro**: Registro de novos usuários
- ✅ **Tela de Criptografar**: Criptografa mensagens usando a Cifra de César
- ✅ **Tela de Descriptografar**: Descriptografa mensagens usando hash único
- ✅ **Autenticação JWT**: Garante autenticidade, integridade e confidencialidade
- ✅ **Hash único**: Cada chave de criptografia só pode ser usada uma vez
- ✅ **Documentação Swagger**: API totalmente documentada

## 🛠️ Tecnologias

### Backend
- Node.js
- Express.js
- SQLite (banco de dados)
- JWT (autenticação)
- bcryptjs (hash de senhas)
- Swagger (documentação da API)

### Frontend
- React
- React Router
- Axios
- Vite

## 📦 Instalação

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn

### Backend

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente (opcional):
```bash
# O arquivo .env já está configurado com valores padrão
# Você pode editá-lo se necessário
```

4. Inicie o servidor:
```bash
# Modo desenvolvimento (com nodemon)
npm run dev

# Modo produção
npm start
```

O servidor estará rodando em `http://localhost:3001`

### Frontend

1. Navegue até a pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará rodando em `http://localhost:3000`

## 📚 Documentação da API

Após iniciar o backend, acesse a documentação Swagger em:
```
http://localhost:3001/api-docs
```

## 🔐 Como Usar

1. **Cadastro**: Crie uma conta na tela de cadastro
2. **Login**: Faça login com suas credenciais
3. **Criptografar**: 
   - Digite a mensagem que deseja criptografar
   - Informe o passo (número de casas a serem deslocadas)
   - Clique em "Criptografar"
   - **IMPORTANTE**: Guarde o hash gerado! Ele será necessário para descriptografar
4. **Descriptografar**:
   - Digite a mensagem criptografada
   - Digite o hash correspondente
   - Clique em "Descriptografar"
   - ⚠️ Cada hash só pode ser usado uma vez!

## 🎯 Características da Cifra de César

- Suporta caracteres alfanuméricos (a-z, A-Z, 0-9)
- O passo pode ser positivo ou negativo
- Caracteres especiais são mantidos sem alteração
- Cada criptografia gera um hash único que serve como chave privada

## 📁 Estrutura do Projeto

```
cesar-cypher/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── cipherController.js
│   ├── database/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── cipherRoutes.js
│   ├── utils/
│   │   └── caesarCipher.js
│   ├── server.js
│   ├── swagger.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🔒 Segurança

- Senhas são armazenadas com hash bcrypt
- Autenticação via JWT
- Hash de criptografia único e de uso único
- Validação de dados no backend e frontend
- CORS configurado

## 📝 Notas Importantes

- O hash gerado na criptografia **deve ser guardado** para descriptografar
- Cada hash **só pode ser usado uma vez**
- O passo pode ser qualquer número inteiro (positivo ou negativo)
- Apenas caracteres alfanuméricos são criptografados; caracteres especiais são mantidos

## 🚀 Desenvolvimento

Para desenvolvimento, use:
- Backend: `npm run dev` (com nodemon para auto-reload)
- Frontend: `npm run dev` (com Vite para hot-reload)

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.

