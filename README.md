# SeenIt – Web

Administrationsside til SeenIt, udviklet som en del af vores eksamensprojekt.

Web bruges af administratorer til at administrere film, brugere og anmeldelser. Brugerappen ligger i det separate repository `si-mobile`.

## Production

[Åbn SeenIt Web](https://2-29-189-168.sslip.io/)

Applikationen hostes på vores Hetzner-server med Docker Compose og Caddy til HTTPS. Login kræver en administratorkonto.

## Teknologier

- Next.js med App Router
- React og TypeScript
- Tailwind CSS
- Vitest og Testing Library
- NestJS-backend med PostgreSQL i separate repositories

## Lokal opsætning

Kræver Node.js 22 og npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Åbn [localhost:3000](http://localhost:3000).

`.env.local` skal indeholde backendens adresse uden `/api`:

```env
API_URL=https://api.2-29-189-168.sslip.io
```

## Kommandoer

| Kommando | Formål |
| --- | --- |
| `npm run dev` | Start udviklingsserveren |
| `npm run build` | Byg applikationen |
| `npm start` | Start den byggede applikation |
| `npm run lint` | Kør ESLint |
| `npm test` | Kør tests |

## Projektstruktur

- `app/`: sider, layouts og server actions.
- `components/`: genbrugelige UI- og domænekomponenter.
- `lib/api/`: kald til backenden.
- `types/`: fælles TypeScript-typer.

## Samarbejde og deployment

Vi arbejder på separate feature-branches fra opdateret `develop`. Ændringer gennemgås via pull requests til `develop`, og stabile ændringer merges videre til `main`.

Efter godkendt CI på `main` bygger GitHub Actions et Docker-image og deployer web til Hetzner.

