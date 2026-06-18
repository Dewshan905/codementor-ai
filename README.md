# CodeMentor AI

CodeMentor AI is a production-oriented full-stack AI code reviewer. It lets users paste source code, choose a programming language, submit it for review, and receive structured feedback from OpenAI. Reviews are persisted in PostgreSQL through Prisma so teams can track history over time.

## Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: PostgreSQL
- ORM: Prisma
- AI: OpenAI API
- Runtime: TypeScript

## Features

- Paste code editor
- Programming language selection
- AI-generated code reviews
- Quality, performance, security, and readability scores
- Bugs, improvements, best practices, and improved code
- Review history stored in PostgreSQL
- Responsive modern UI
- Environment variable validation
- Centralized error handling
- Loading and empty states
- Docker support

## Project Structure

- apps/web - React + Vite frontend
- apps/server - Express API + Prisma backend
- packages/shared - Shared types and schemas

## Prerequisites

- Node.js 22+
- PostgreSQL 16+
- OpenAI API key

## Environment

Copy `.env.example` to `.env` and set the values.

Important variables:

- `DATABASE_URL`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `CORS_ORIGIN`
- `VITE_API_URL`

## Development

1. Install dependencies.
2. Run Prisma generate and migrations.
3. Start the frontend and backend.

```bash
npm install
npm run db:generate
npm run db:migrate
npm run dev
```

The frontend runs on `http://localhost:5173` and the API runs on `http://localhost:4000`.

## Database

The Prisma schema is located at `apps/server/prisma/schema.prisma`.

Useful commands:

```bash
npm run db:generate
npm run db:migrate
npm run db:studio
```

## Docker

Build and run the stack with Docker Compose:

```bash
docker compose up --build
```

The app container serves the API and the production frontend build on port `4000`.

## API

- `GET /api/health` - health check
- `GET /api/reviews` - review history
- `POST /api/reviews` - submit code for review

## Notes

- The AI response is constrained to a JSON structure and validated before persistence.
- The app is organized to keep presentation, API, data access, and AI orchestration separated.