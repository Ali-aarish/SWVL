# SWVL 🚌📍

**A Technology-Enabled Mass Transit Platform.**

📍 Country: Egypt

---

## What is SWVL?

SWVL lets people book a seat on a bus that runs along a **fixed route** with set
stops — like a smart, app-based public bus. Customers pick a route and a stop,
reserve a seat, and pay in the app. Drivers (captains) follow the route and pick
up booked passengers. An operations team plans routes, optimizes them, and grows
the network across cities.

## The Apps

| App | Who uses it | What they do |
|-----|-------------|--------------|
| **Customer App** | Passengers | Find routes, book a seat, track the bus, pay |
| **Driver App** | Bus captains | See their route & passengers, run the trip |
| **Admin Panel** | Operations team | Plan routes, optimize, manage buses & growth |

All connect to a single **Backend** that stores the data and runs the logic.

## Main Features

- 🚌 **Fixed Routes** — Buses run set routes with known stops
- 🎟️ **Seat Booking** — Reserve a seat for a specific trip
- 📍 **Live Tracking** — See where the bus is on the route
- 🧭 **Route Optimization** — Plan efficient routes and stops
- 💳 **Payments** — Pay in the app (card, wallet, cash)
- 🏙️ **Multi-City Scaling** — Grow the network across cities

## Project Structure

```
SWVL/
├── customer-app/    → App for passengers
├── driver-app/      → App for bus captains
├── admin-panel/     → Dashboard for the operations team
├── backend/         → Server, database, and business logic
└── docs/            → Project documentation
```

## Tech (Suggested)

- **Customer / Driver Apps**: React Native / Flutter (mobile)
- **Admin Panel**: React (web dashboard)
- **Backend**: Node.js + Express
- **Database**: MongoDB / PostgreSQL
- **Live Tracking & Routes**: Maps + real-time updates (Google Maps, WebSocket/Socket.IO)
- **Payments**: Payment gateway (card, wallet, cash)

## Demo Code

This project ships with **lightweight demo code** to show how the pieces
connect. It uses **in-memory sample data** (no real database), is heavily
commented, and is for learning — not production.

- Backend serves sample routes/buses and accepts bookings at `http://localhost:5000/api`
- Each app fetches from that backend and shows a simple working screen

> To run it for real, each part still needs its own `package.json` + dependencies.
