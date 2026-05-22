# EventFlow

EventFlow is a diploma MVP for organizing mass events. The repository connects the written bachelor thesis with a minimal full-stack implementation: event creation, public catalog, participant registration, electronic ticket generation, check-in and basic analytics.

## Diploma data

- Author: Denys Logvin, group AS-222
- Topic: Web application for organizing mass events
- Supervisor: Andrii Volodymyrovych Denysenko

## MVP scope

Implemented project structure follows the diploma architecture:

- frontend: React, TypeScript, Vite;
- backend: Node.js, NestJS;
- database: PostgreSQL;
- auth: JWT;
- access control: RBAC.

Core scenarios:

1. User registration and login.
2. Organizer creates an event.
3. Visitors view published events.
4. Participant opens an event page.
5. Participant registers for an event.
6. Server checks duplicate registration.
7. Server checks event capacity.
8. System generates `ticketCode`.
9. Venue admin checks ticket at the entrance.
10. Organizer views basic analytics: total registrations, checked-in count and capacity usage.

The MVP intentionally does not include online payments, SMS/email integration, camera QR scanning or advanced marketing analytics.

## Repository structure

```text
backend/
  src/modules/auth
  src/modules/users
  src/modules/events
  src/modules/registrations
  src/modules/tickets
  src/modules/notifications
  src/modules/analytics
  src/guards
  src/filters
frontend/
  src/pages
  src/components
  src/services
  src/hooks
  src/routes
docs/
  dyplomna-robota-EventFlow.docx
app/
  static demo and diploma screenshots
```

## Run locally

Copy environment variables:

```bash
cp .env.example .env
```

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Install and run backend:

```bash
cd backend
npm install
npm run start:dev
```

Install and run frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at `http://localhost:5173`, backend API at `http://localhost:3000/api`.

## Tests

Backend contains focused unit tests for the main business rules:

- registration is allowed when the event is published and has free capacity;
- duplicate registration is blocked;
- capacity overflow is blocked;
- active ticket can be checked in;
- repeated check-in is blocked;
- ticket code format is stable.

Run:

```bash
cd backend
npm test
```

## API highlights

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events`
- `PATCH /api/events/:id`
- `PUT /api/events/:id`
- `POST /api/events/:id/publish`
- `POST /api/events/:id/register`
- `GET /api/events/:id/participants`
- `POST /api/tickets/check-in`
- `GET /api/events/:id/analytics`

## Review package

The `docs/` folder contains the ready diploma document. The legacy `app/` folder is kept as a static visual demo with screenshots and diagrams used during diploma preparation.
