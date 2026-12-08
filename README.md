# DORAK API

REST API backend for **DORAK**, a platform for board-game packages, individual strategy games, rentals, purchases, order management, and event / business requests.

## Technology Stack

- **Backend:** NestJS 12, TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma 7
- **Authentication:** JWT access tokens and refresh-token sessions
- **Validation:** `class-validator`, `class-transformer`
- **API documentation:** Swagger / OpenAPI
- **Security and operations:** Helmet, request throttling, centralized exception handling
- **Testing:** Vitest and Supertest

## Architecture

The application follows a modular NestJS architecture. HTTP requests enter through the global `/api/v1` prefix, pass through validation, exception handling, throttling and authorization, then reach the relevant feature module. Feature services use Prisma to access PostgreSQL.

```mermaid
flowchart TB
    Client["Web / Mobile Client"] --> API["NestJS REST API<br/>/api/v1"]
    API --> Guards["Global Guards<br/>Throttling + Admin Area"]
    Guards --> Validation["Validation Pipe"]
    Validation --> Modules

    subgraph Modules["NestJS Feature Modules"]
      Auth["Auth Module"]
      Users["Users Module"]
      Categories["Categories Module"]
      Products["Products Module"]
      Orders["Orders Module"]
      Uploads["Uploads Module"]
      Stats["Stats Module"]
      Events["Events Module"]
    end

    Auth --> Prisma["Prisma Service"]
    Users --> Prisma
    Categories --> Prisma
    Products --> Prisma
    Orders --> Prisma
    Stats --> Prisma
    Events --> Prisma
    Uploads --> Storage["Local Upload Storage"]
    Prisma --> DB[("PostgreSQL")]
    API --> Swagger["Swagger UI<br/>/api/v1/docs"]
```

### Request lifecycle

1. Client sends an HTTP request to `/api/v1/...`.
2. CORS policy controls which browser origins may access the API.
3. Global throttling and the admin-area guard apply request protection.
4. DTO validation runs through the configured global validation pipe.
5. The matching controller delegates business logic to its service.
6. Prisma reads or updates PostgreSQL.
7. The API returns a JSON response; centralized exception handling formats errors.

## Main Modules

| Module | Responsibility |
|---|---|
| Auth | Login, JWT authentication, refresh-token sessions and logout flows |
| Users | User account administration |
| Categories | Product category management |
| Products | Product catalog, packages, strategy games and availability |
| Orders | Rental / purchase orders and order items |
| Uploads | Static upload handling |
| Stats | Administrative statistics |
| Events | Event and B2B request management |
| Prisma | Database access |

## Database ERD

The diagram below is based on the checked-in Prisma schema (`prisma/schema.prisma`).

```mermaid
erDiagram
    User ||--o{ Session : has
    User ||--o{ Order : places
    Category ||--o{ Product : contains
    Product ||--o{ PackageGame : includes
    Product ||--o{ OrderItem : referenced_by
    PackageGame o|--o{ OrderItem : selected_in
    Order ||--|{ OrderItem : contains
    Order o|--o{ Order : follow_up

    User {
      uuid id PK
      string firstName
      string lastName
      date dateOfBirth
      string phone
      string email
      enum governorate
      string passwordHash
      enum role
      datetime deletedAt
    }
    Session {
      uuid id PK
      uuid userId FK
      string refreshHash
      string prevRefreshHash
      datetime expiresAt
      datetime absoluteExpiresAt
      datetime revokedAt
    }
    Category {
      uuid id PK
      string name
      string slug
    }
    Product {
      uuid id PK
      uuid categoryId FK
      enum productType
      string name
      string slug
      int ageMin
      int playersMin
      int playersMax
      int playTime
      decimal rentalPrice
      decimal purchasePrice
      int totalQuantity
      int availableQuantity
      boolean isActive
    }
    PackageGame {
      uuid id PK
      uuid productId FK
      int slotOrder
      string name
      decimal singlePurchasePrice
    }
    Order {
      uuid id PK
      int seq
      uuid userId FK
      uuid relatedOrderId FK
      enum orderType
      enum orderSource
      enum status
      decimal subtotal
      decimal deliveryFee
      decimal grandTotal
    }
    OrderItem {
      uuid id PK
      uuid orderId FK
      uuid productId FK
      uuid packageGameId FK
      string snapshotTitle
      decimal unitPriceSnapshot
    }
    EventRequest {
      uuid id PK
      string name
      string organization
      enum requestType
      int estimatedPeople
      date requestedDate
      enum status
    }
```

> `EventRequest` is an independent request entity and has no foreign-key relationship in the current Prisma schema. Database-level partial unique indexes and other SQL migration constraints may also exist outside the Prisma model declarations.

## API Documentation (Swagger)

When the API is running, open:

- Local: `http://localhost:3000/api/v1/docs`
- Production: `https://dorakapi-production.up.railway.app/api/v1/docs`

Swagger UI is configured in `src/main.ts` and uses Bearer JWT authentication. The OpenAPI snapshot file is available at [`docs/swagger.json`](docs/swagger.json).

**Important:** The committed JSON file is a starter OpenAPI document. To publish an exact endpoint-by-endpoint snapshot, export the document generated by the running application after all controllers and DTOs are loaded. The live Swagger UI is the source of truth.

## Getting Started

### Requirements

- Node.js (compatible with the project runtime)
- npm
- PostgreSQL

### Installation

```bash
git clone https://github.com/MOhamadOmarHajALi/Dorak_API.git
cd Dorak_API
npm install
```

### Environment variables

Create a `.env` file based on `.example.env` and fill in the values for your environment. Never commit real secrets.

Typical configuration includes:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/dorak_db"
JWT_ACCESS_SECRET="replace-with-a-long-random-secret-at-least-32-characters"
CORS_ORIGINS="http://localhost:3000"
SERVER_PORT=3000
```

Use the exact variable names and additional required settings from `.example.env`.

### Database

```bash
npx prisma migrate deploy
npx prisma generate
npm run db:seed
```

For local development, use the migration workflow configured for your environment. Review the seed script before running demo or reset seed commands.

### Run

```bash
# Development with watch mode
npm run start:dev

# Production build
npm run build
npm run start:prod
```

## Useful Commands

| Command | Description |
|---|---|
| `npm run start:dev` | Start in watch mode |
| `npm run build` | Build the application |
| `npm run start:prod` | Run compiled application |
| `npm run lint` | Lint source and tests |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run test:cov` | Run tests with coverage |
| `npm run db:seed` | Run the configured database seed |

## Security Notes

- Keep JWT secrets and database credentials outside source control.
- Configure `CORS_ORIGINS` with the exact frontend origins used in each environment.
- Use HTTPS in production.
- Protect administrative routes with the project's authentication and authorization guards.
- Refresh tokens are stored as hashes in the session model; do not log raw tokens.
- Review upload restrictions and reverse-proxy settings before production deployment.

## Repository Structure

```text
.
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── auth/
│   ├── categories/
│   ├── common/
│   ├── events/
│   ├── orders/
│   ├── prisma/
│   ├── products/
│   ├── stats/
│   ├── uploads/
│   └── users/
├── test/
├── docs/
│   └── swagger.json
└── README.md
```

## Deployment

The production API has been configured at:

`https://dorakapi-production.up.railway.app`

Set production environment variables in the hosting provider, run database migrations as part of deployment, and ensure the frontend origin is included in `CORS_ORIGINS`.



## Author

**Mohammad Omar Haj Ali**

- GitHub: [MOhamadOmarHajALi](https://github.com/MOhamadOmarHajALi)
- Repository: [Dorak_API](https://github.com/MOhamadOmarHajALi/Dorak_API)


## Diagram files

- Architecture source: [`docs/architecture.mmd`](docs/architecture.mmd)
- ERD image: ![DORAK ERD](docs/erd.svg)
