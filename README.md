# Atlas Forge Studio

Application web **Atlas Forge** — sites web clairs et utiles pour les artisans, avec boutiques de démonstration pour les métiers manuels.

## Scripts principaux

- `pnpm --filter @workspace/atlas-forge run dev` — lancer le site frontend en développement (port 3000 par défaut)
- `pnpm --filter @workspace/api-server run dev` — lancer le serveur API
- `pnpm run typecheck` — vérification TypeScript sur l'ensemble du workspace
- `pnpm run build` — vérification TypeScript + build de production de tous les packages
- `pnpm --filter @workspace/api-spec run codegen` — régénérer les hooks API et schémas Zod depuis la spec OpenAPI
- `pnpm --filter @workspace/db run push` — pousser les changements de schéma DB (PostgreSQL + Drizzle ORM)

## Stack technique

- Monorepo `pnpm` workspaces, TypeScript 5.9
- Frontend : React 19, Vite 7, Tailwind CSS 4, Wouter, Framer Motion
- Backend : Express 5, PostgreSQL + Drizzle ORM, Zod
