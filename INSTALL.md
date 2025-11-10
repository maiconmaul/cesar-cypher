# Guia de Instalação

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

## 🚀 Instalação Rápida

### 1. Backend

```bash
# Navegue até a pasta do backend
cd backend

# Instale as dependências
npm install

# Crie o arquivo .env (opcional - valores padrão já estão configurados)
# Copie o arquivo env.example para .env
cp env.example .env

# Edite o .env se necessário (opcional)
# O arquivo já tem valores padrão que funcionam

# Inicie o servidor
npm run dev
```

O backend estará rodando em `http://localhost:3001`

### 2. Frontend

Em um novo terminal:

```bash
# Navegue até a pasta do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

## ✅ Verificação

1. Acesse `http://localhost:3000` no navegador
2. Acesse `http://localhost:3001/api-docs` para ver a documentação Swagger
3. Acesse `http://localhost:3001/health` para verificar se o backend está funcionando

## 🔧 Solução de Problemas

### Erro: "Cannot find module"
- Execute `npm install` novamente na pasta correspondente

### Erro: "Port already in use"
- Altere a porta no arquivo `.env` (backend) ou `vite.config.js` (frontend)

### Erro de conexão entre frontend e backend
- Verifique se o backend está rodando na porta 3001
- Verifique se o CORS está habilitado no backend

## 📝 Notas

- O banco de dados SQLite será criado automaticamente na primeira execução
- O arquivo `.env` é opcional - valores padrão já estão configurados
- Para produção, altere o `JWT_SECRET` no arquivo `.env`

