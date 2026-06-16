# Backend ⚙️

The **server** that powers all the apps. It stores the data and runs the
business logic. The Customer App, Driver App, and Admin Panel all talk to
this backend.

## What the backend handles
- User accounts and login (passengers, drivers, admins)
- Routes and stops
- Buses and trips
- Seat bookings
- Live location tracking
- Payments
- Cities and growth metrics

## Folders
```
backend/
├── routes/       → The API endpoints (URLs the apps call)
├── controllers/  → Logic that runs for each request
├── models/       → Database structure (what data looks like)
├── middleware/   → Checks that run between request and response (e.g. auth)
├── config/       → Settings (database, keys, environment)
└── utils/        → Helper functions used in many places
```

> Note: "routes/" here means **API endpoints** (a coding term). The bus
> routes/stops live in the **models** and **controllers** (Route, Trip).

## Suggested Tech
- Node.js + Express
- MongoDB / PostgreSQL
- WebSocket / Socket.IO (for live bus tracking)

## Run (Demo)
The demo backend uses in-memory sample data. Once dependencies are added:
```
npm install
node server.js      # runs on http://localhost:5000
```
