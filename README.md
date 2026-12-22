# 🏨 Hotel & Travel Platform

Plataforma full stack de viagens: catálogo de hotéis e passagens com ofertas em destaque, banners promocionais e área do usuário com cadastro e login.

## ✨ Funcionalidades

- **Hotéis**: listagem completa e vitrine de destaques (`GET /api/hoteis`, `GET /api/hoteis/destaque`)
- **Passagens**: listagem, maiores descontos e mais visitadas (`GET /api/passagens`, `/descontos`, `/mais-visitados`)
- **Banners**: banner principal (hero) e carrossel promocional (`GET /api/banners/hero`, `/carousel`)
- **Usuários**: cadastro, login e perfil (`POST /api/usuarios/cadastro`, `/login`, `/logout`, `GET /api/usuarios/perfil`)
- **Dashboard** (Angular): reúne banner, hotéis em destaque e passagens em promoção após o login

## 🔐 Autenticação

O JWT é entregue em **cookie httpOnly** (`access_token`, `SameSite=Lax`, `Secure` em produção): o JavaScript do front nunca lê o token. O navegador envia o cookie automaticamente nas chamadas à API (`withCredentials`), e a sessão é restaurada pelo `GET /api/usuarios/perfil`. O guard também aceita `Authorization: Bearer` para clientes de API.

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Angular 20 (standalone components + signals) + SCSS |
| Backend | NestJS 10 + TypeScript |
| Banco de dados | PostgreSQL + Prisma 5 |
| Validação | Zod |
| Autenticação | JWT em cookie httpOnly + bcrypt |
| Containerização | Docker + Docker Compose |

## 📁 Estrutura (MVC modular)

```
Projeto-full-stack-Site-Hoteis/
├── backend/                 # API NestJS
│   ├── prisma/              # schema, migrations e seed
│   └── src/
│       ├── modules/         # usuario, hotel, passagem, banner
│       │   └── <modulo>/    # controller → service → repositories (+ dto/ e entities/)
│       └── shared/          # prisma, guards, filters, pipes, errors, utils
├── frontend/                # App Angular
│   └── src/app/
│       ├── core/            # auth, guards, interceptors, layouts
│       ├── features/        # auth, dashboard, catalogo
│       └── shared/          # componentes reutilizáveis
└── docker-compose.yml
```

## 🚀 Rodando com Docker (recomendado)

Pré-requisitos: Docker e Docker Compose.

```bash
git clone https://github.com/joaopedrofuhr45-cmd/Projeto-full-stack-Site-Hoteis.git
cd Projeto-full-stack-Site-Hoteis

cp backend/.env.example backend/.env
docker compose up --build
```

O backend roda as migrations na subida (`prisma migrate deploy`). Para popular o banco com os dados de demonstração:

```bash
docker compose exec backend npx prisma db seed
```

| Serviço | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| Backend (API) | http://localhost:3000 |

No Docker, o nginx do frontend faz proxy de `/api` para o backend — front e API ficam na mesma origem e o cookie de autenticação é first-party.

## 🧑‍💻 Rodando localmente (sem Docker)

Pré-requisitos: Node.js 20+, PostgreSQL.

### Backend

```bash
cd backend
npm install
cp .env.example .env        # ajuste DATABASE_URL, JWT_SECRET e API_KEY
npx prisma migrate dev      # cria as tabelas
npm run seed                # popula hotéis, passagens, banners e o usuário demo
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm start                   # http://localhost:4200 (proxy /api → localhost:3000)
```

Usuário de demonstração criado pelo seed: `demo@email.com` / `123456` (troque em qualquer ambiente real).

## 🔧 Variáveis de ambiente (backend/.env)

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hoteis?schema=public"
JWT_SECRET="troque-esta-chave"
API_KEY="troque-esta-chave"
FRONTEND_URL="http://localhost:4200"
```

## 📝 Scripts

Backend: `npm run start:dev` · `npm run build` · `npm run start:prod` · `npm run seed` · `npm run prisma:studio`
Frontend: `npm start` · `npm run build` · `npm test`

## 📄 Licença

MIT

## Reservas e viagens

- Busca de hotéis: `GET /api/hoteis?busca&precoMax&estrelas&ordem`
- Detalhes: `GET /api/hoteis/:id` e `GET /api/passagens/:id`
- Reservas (exigem login): `POST /api/reservas`, `GET /api/reservas`, `PATCH /api/reservas/:id/cancelar`
- O total é calculado no servidor. O pagamento é simulado, nada é cobrado.
- `POST /api/banners` agora exige o header `x-api-key`.

Depois de atualizar o código, aplique a migration e recarregue os dados de exemplo (o seed **apaga** os dados atuais):

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
npm run seed
npm test
```
