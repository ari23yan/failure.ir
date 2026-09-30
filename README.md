# failure.ir

**دیوار شکست‌ها** — بایگانی ناشناس شکست‌های انسانی

A web platform where people can anonymously or publicly share their failures on an infinite spatial wall.

## Tech Stack

- **Frontend**: Astro + React (islands) + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Shared**: TypeScript types, validation schemas, constants

## Project Structure

```
failure-ir/
├── apps/
│   ├── web/              # Astro frontend
│   └── api/              # Express backend
├── packages/
│   └── shared/           # Shared types, validation, constants
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB 6+

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

### Database Seeding

```bash
npm run seed
```

This creates:
- 20 sample failures (approved)
- Admin user: `admin` / `admin123`

### Development

```bash
npm run dev
```

This starts both the API (port 3001) and the frontend (port 4321).

### Production Build

```bash
npm run build
```

## API Endpoints

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/failures` | Get failures in viewport |
| GET | `/api/failures/:code` | Get single failure |
| GET | `/api/failures/random` | Get random failure |
| GET | `/api/failures/search?q=` | Search failures |
| GET | `/api/failures/:code/nearby` | Get nearby failures |
| GET | `/api/failures/archive` | Get all failures (paginated) |
| POST | `/api/failures` | Submit new failure |
| POST | `/api/failures/:code/reactions` | Add reaction |
| POST | `/api/failures/:code/report` | Report failure |

### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/failures` | Get moderation queue |
| PATCH | `/api/admin/failures/:id` | Update failure |
| DELETE | `/api/admin/failures/:id` | Delete failure |
| GET | `/api/admin/reports` | Get reports |
| PATCH | `/api/admin/reports/:id` | Update report |

## Design Philosophy

failure.ir is **not**:
- A motivational website
- A self-help platform
- LinkedIn
- A startup success community
- A therapy platform

failure.ir **is**:
- An anonymous public archive
- A physical wall of failures
- A literary project
- An interactive installation

The platform treats failure honestly, quietly, intellectually, sometimes humorously, and sometimes painfully.

## License

MIT
