# 🏨 Sistema de Gestão de Hotéis

Aplicação fullstack para gerenciamento de hotéis, com controle de reservas, quartos e hóspedes.

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Angular + SCSS |
| Backend | NestJS + TypeScript |
| Banco de dados | PostgreSQL |
| Documentação | Swagger (OpenAPI) |
| Containerização | Docker + Docker Compose |

## 📁 Estrutura do Projeto

```
refatorado/
├── backend/        # API NestJS
├── frontend/       # App Angular
├── docker-compose.yml
└── README.md
```

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) e Docker Compose
- [npm](https://www.npmjs.com/) ou yarn

## 🚀 Rodando com Docker (recomendado)

```bash
# Clone o repositório
git clone https://github.com/joaopedrofuhr45-cmd/refatorado.git
cd refatorado

# Copie e configure as variáveis de ambiente
cp backend/.env.example backend/.env

# Suba todos os serviços
docker compose up --build
```

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| Backend (API) | http://localhost:3000 |
| Swagger | http://localhost:3000/api/docs |

## 🧑‍💻 Rodando Localmente (sem Docker)

### Backend

```bash
cd backend
npm install
cp .env.example .env   # configure as variáveis
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
ng serve
```

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` dentro de `backend/` com base no `.env.example`:

```env
# App
PORT=3000
NODE_ENV=development

# Banco de dados
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=hoteis

# JWT
JWT_SECRET=sua_chave_secreta
JWT_EXPIRES_IN=7d
```

## 📖 Documentação da API

Com o backend rodando, acesse o Swagger em:

```
http://localhost:3000/api/docs
```

## 🐳 Deploy no Render

O projeto está configurado para deploy no [Render](https://render.com/).

**Backend (Web Service):**
- Build Command: `cd backend && npm install && npm run build`
- Start Command: `cd backend && npm run start:prod`

**Frontend (Static Site):**
- Build Command: `cd frontend && npm install && ng build --configuration=production`
- Publish Directory: `frontend/dist/frontend/browser`

**Banco de dados:**
- Crie um serviço **PostgreSQL** no Render e conecte via `DATABASE_URL`.

## 📝 Scripts disponíveis

### Backend
```bash
npm run start:dev    # Desenvolvimento com hot reload
npm run build        # Build de produção
npm run start:prod   # Inicia em produção
npm run test         # Testes unitários
```

### Frontend
```bash
ng serve             # Desenvolvimento
ng build             # Build de produção
ng test              # Testes
```

## 📄 Licença

MIT
