# SeenIt – Web

SeenIt er en filmapp, hvor du kan finde film, gemme dem på din watchlist og dele anmeldelser med andre. I loglisten kan du se og redigere dine egne anmeldelser.

| Projekt | Formål | Teknologi |
| --- | --- | --- |
| [Mobilapp](https://github.com/ROCwebek/si-mobile#get-started) | Find film, gem dem og skriv anmeldelser | React Native og Expo |
| **Webadministration (dette repository)** | Administrer film, brugere og anmeldelser | Next.js |
| [Backend](https://github.com/ROCwebek/si-backend#setup) | Fælles REST API og database | NestJS, TypeORM og PostgreSQL |

[Prøv SeenIt](#prøv-seenit) · [Lokal installation](#lokal-installation) · [Systemarkitektur](#systemarkitektur) · [AI og test](#ai-og-test)

## Projektgruppe

| Navn | GitHub |
| --- | --- |
| Oscar Lund Albertsen | [oscarlund121](https://github.com/oscarlund121) |
| Rasmus Rohde Meinche | [RasmusMeinche](https://github.com/RasmusMeinche) |
| Cecilie Jadach Petersen | [Cecilie-Jadach](https://github.com/Cecilie-Jadach) |

## Prøv SeenIt

[Åbn SeenIt Web](https://2-29-189-168.sslip.io/), og log ind som administrator. En almindelig brugerkonto giver kun adgang til mobilappen.

Du kan søge efter en film, åbne den og læse anmeldelserne. Som administrator kan du også oprette og slette film, fjerne anmeldelser og slette brugere. Brug den lokale database, når du tester sletning.

## Lokal installation

Du skal bruge Git, Node.js 22 og npm.

```bash
git clone https://github.com/ROCwebek/si-web.git
cd si-web
npm ci
```

### Vælg backend

Kopiér `.env.example` til `.env.local` i `si-web`. Vælg én af de to linjer. Skriv adressen uden `/api`.

| Backend | Linje i `.env.local` |
| --- | --- |
| [Lokal backend](https://github.com/ROCwebek/si-backend#setup) med testdata | `API_URL=http://localhost:3000` |
| Fælles server | `API_URL=https://api.2-29-189-168.sslip.io` |

### Start websiden

Start først backenden, hvis du bruger lokale testdata. Kør derefter denne kommando i `si-web`.

```bash
npm run dev -- --port 3001
```

Åbn [localhost:3001](http://localhost:3001). Vi bruger port 3001, fordi den lokale backend bruger port 3000.

**Lokalt login** – brug `admin@example.com` og adgangskoden `password`. Hvis du har valgt den fælles server, skal du bruge en administratorkonto fra den server.

## Systemarkitektur

Vi bygger siderne med Next.js, React og TypeScript. Tailwind CSS styrer sidernes udseende. Next.js App Router bruger mapperne i [app/](app/) til at bestemme, hvilken side du ser.

| Adresse | Hvad kan du gøre? |
| --- | --- |
| `/login` | Log ind som administrator |
| `/movies` | Søg efter film |
| `/movies/new` | Opret en film |
| `/movies/[movieId]` | Se en film og dens anmeldelser |
| `/users` | Se brugerne og slette en bruger |

Når du logger ind, gemmer Next.js dit loginbevis i en [cookie](lib/session.ts). [Serveren tjekker din rolle](lib/require-admin.ts), før du får adgang til administrationen.

Når du opretter en film, sender formularen oplysningerne til en [funktion på serveren](app/actions/movies.ts). Funktionen kalder backenden. Når filmen er gemt, åbner websiden den nye film.

### Mappestruktur og navngivning

| Mappe | Indhold |
| --- | --- |
| `app/` | Sider og fælles layout |
| `app/actions/` | Funktioner på serveren, der fx opretter en film |
| `components/` | Dele af siderne, fx filmkort og formularer |
| `lib/api/` | Kald til backenden |
| `types/` | TypeScript-typer for de data, websiden bruger |
| `__tests__/` | Automatiske tests |

Vi bruger engelske navne i koden. Komponenter starter med stort og har samme navn som filen, fx [MovieCard.tsx](components/movies/MovieCard.tsx). Andre filer bruger små bogstaver og bindestreg mellem ord, fx `require-admin.ts`. Selve siden i hver mappe hedder `page.tsx`.

### Udgivelse

Vi laver ændringer på en ny Git-gren fra `develop` og gennemgår dem i en pull request. Når ændringerne er klar, samler vi dem i `main`. Når de automatiske tjek er bestået, bygger GitHub Actions et Docker-image og opdaterer websiden på Hetzner.

Se [backendens API-oversigt](https://github.com/ROCwebek/si-backend/blob/main/README.da.md#api-endpoints) for alle ruter og krav til login.

## AI og test

1. Åbn `si-web` i Codex på en ny Git-gren.
2. Bed Codex læse [AGENTS.md](AGENTS.md) og de relevante [kodeeksempler](docs/code-examples.md).
3. Beskriv én ændring, og forklar, hvordan den skal virke.
4. Gennemgå ændringerne med `git diff`, og kør projektets tjek.

```bash
npm run lint
npx next typegen
npx tsc --noEmit
npm test
npm run build
```

Vi bruger Vitest og Testing Library. Prøv også at logge ind lokalt med begge roller. Administratorkontoen skal give adgang til filmoversigten. En almindelig bruger som `anna@example.com` med adgangskoden `password` skal afvises.
