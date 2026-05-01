# Incident Management System (IMS)

## Overview

The Incident Management System (IMS) is a resilient, event-driven platform designed to handle high-volume signals from distributed systems, process them asynchronously, and manage incidents through a structured lifecycle with mandatory Root Cause Analysis (RCA).

This system simulates a production-grade monitoring pipeline involving APIs, message queues, distributed storage systems, and a real-time dashboard.

---

## Architecture Overview

Signal → Fastify API → Kafka → Consumer → Processing Layer
→ MongoDB (Raw Signals - Data Lake)
→ PostgreSQL (Work Items - Source of Truth)
→ Redis (Dashboard Cache - Hot Path)
→ React Dashboard (UI)

---

## Tech Stack

### Backend

* Node.js (Fastify)
* Kafka (asynchronous messaging)
* MongoDB (NoSQL data lake)
* PostgreSQL (relational source of truth)
* Redis (in-memory cache)

### Frontend

* React (Vite)

### Infrastructure

* Docker & Docker Compose

---

## Key Features

### 1. High Throughput Signal Ingestion

* Asynchronous ingestion using Kafka
* Handles burst traffic without blocking the API layer
* Rate limiting prevents overload

---

### 2. Debouncing Logic

* Multiple signals for the same `component_id` within a short window are grouped into a single Work Item
* All signals are still stored in MongoDB and linked to that Work Item

---

### 3. Multi-Layer Data Storage

| Layer      | Purpose                              |
| ---------- | ------------------------------------ |
| MongoDB    | Stores raw signals (audit log)       |
| PostgreSQL | Stores work items and RCA            |
| Redis      | Caches dashboard state (fast access) |

---

### 4. Workflow Engine (State Pattern)

Incident lifecycle:

OPEN → INVESTIGATING → RESOLVED → CLOSED

* Controlled state transitions
* Invalid transitions are rejected
* RCA is mandatory before closing an incident

---

### 5. Alerting Strategy (Strategy Pattern)

* Different components trigger different alert severities
* Example:

  * RDBMS failure → P0 (critical)
  * Cache issue → P2 (medium)

---

### 6. RCA Enforcement

* Work Items cannot transition to CLOSED without RCA
* RCA includes:

  * Root cause
  * Fix applied
  * Prevention steps

---

### 7. MTTR Calculation

MTTR (Mean Time To Repair) is calculated as:

MTTR = end_time - start_time

* start_time → first signal
* end_time → RCA submission

---

### 8. Asynchronous Processing

* Kafka decouples ingestion from processing
* Consumer handles:

  * Signal processing
  * Work item creation
  * Alert triggering

---

### 9. Caching Strategy

* Redis used for dashboard optimization
* Cache is invalidated on every work item update
* Ensures fresh and fast data

---

### 10. Observability

* `/health` endpoint for service status
* Metrics logging (`Signals/sec`)
* `/metrics/signals` endpoint
* Rolling average for realistic throughput monitoring

---

## Frontend Dashboard

The React-based UI provides:

* Live incident feed
* Click-to-view incident details
* RCA submission form
* State transition controls
* MTTR display
* Auto-refresh every few seconds

---

## API Endpoints

### Signal Ingestion

POST /signal

### Dashboard

GET /dashboard

### Work Item Update

PUT /workitem/:id/state

### Metrics

GET /metrics/signals

### Health Check

GET /health

---

## Setup Instructions

### 1. Start Infrastructure

```bash
docker-compose up -d
```

---

### 2. Start Backend

```bash
cd backend
node src/api/server.js
```

---

### 3. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

---

### 4. Access Dashboard

http://localhost:5173

---

## Sample Data Simulation

To simulate high-volume signals:

```bash
node scripts/sendSignals.js
```

This script generates burst traffic and helps demonstrate debounce logic and system performance.

---

## Project Structure

```
ims-system/
│
├── backend/
│   └── src/
│       ├── api/
│       │   ├── routes/
│       │   │   ├── signal.routes.js
│       │   │   ├── workitem.routes.js
│       │   │   ├── dashboard.routes.js
│       │   │   └── metrics.routes.js
│       │   ├── controllers/
│       │   │   └── signal.controller.js
│       │   └── server.js
│       │
│       ├── config/
│       │   ├── kafka.js
│       │   ├── mongo.js
│       │   ├── postgres.js
│       │   └── redis.js
│       │
│       ├── models/
│       │   └── signal.model.js
│       │
│       ├── services/
│       │   ├── ingestion.service.js
│       │   └── workitem.service.js
│       │
│       ├── workers/
│       │   └── signal.consumer.js
│       │
│       ├── utils/
│       │   └── retry.js
│       │
│       └── metrics/
│           └── metrics.service.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── App.jsx
│       └── api.js
│
├── scripts/
│   └── sendSignals.js
│
├── docker-compose.yml
└── README.md
```

---

## Backpressure Handling

* Kafka buffers incoming signals
* Consumer processes asynchronously
* Redis reduces repeated database reads
* Rate limiting prevents API overload

---

## Key Highlights

* Handles high-volume distributed signals
* Prevents duplicate incident creation via debouncing
* Uses multi-layer storage architecture
* Implements real-world design patterns
* Provides full incident lifecycle management
* Includes a functional frontend dashboard
* Implements caching with proper invalidation

---

## Conclusion

This project demonstrates a scalable, resilient incident management system built using modern distributed system principles. It effectively handles asynchronous workloads, maintains data integrity, and provides real-time visibility into system health and incidents.

The system is designed to closely resemble production-grade monitoring and incident response pipelines used in real-world environments.
