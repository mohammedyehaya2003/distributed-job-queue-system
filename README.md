# Distributed Job Queue System (Backend)

## Overview

A scalable distributed job queue system built using Node.js, Express, PostgreSQL, Redis, and BullMQ.

The system processes background tasks asynchronously through dedicated workers and queues, providing reliable job execution, retry mechanisms, analytics, and monitoring capabilities.

This project demonstrates core backend engineering concepts such as queue-based architectures, worker processing, fault tolerance, validation, rate limiting, and distributed system design.

---

## Features

### Queue Management
- Asynchronous job processing
- BullMQ-based queue architecture
- Redis-backed job storage

### Worker Processing
- Email Worker
- Report Worker
- Image Worker

### Reliability
- Automatic retry mechanism
- Failure tracking
- Status management

### Security & Validation
- Request validation using Express Validator
- API rate limiting
- Error handling

### Monitoring & Analytics
- Job statistics API
- Success rate tracking
- Failure rate tracking
- Dashboard integration

### Database Integration
- PostgreSQL for persistent job storage
- Job status updates
- Analytics data management

---

## System Architecture

Client Request
↓
Express API
↓
Validation Layer
↓
BullMQ Queue
↓
Redis
↓
Worker Processing
↓
PostgreSQL Update
↓
Analytics API
↓
Frontend Dashboard

---

## Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Redis
- BullMQ

### Validation & Security
- Express Validator
- Express Rate Limit

---

## API Endpoints

### Create Job

POST /jobs

### Get All Jobs

GET /jobs

### Get Analytics

GET /stats

---

## Job Processing Flow

1. User submits a job request.
2. Request is validated.
3. Job is pushed into BullMQ.
4. Redis stores the queue.
5. Worker processes the job.
6. Job status is updated in PostgreSQL.
7. Dashboard displays updated analytics.

---

## Project Structure

src/
├── config/
├── controllers/
├── middleware/
├── queues/
├── routes/
├── services/
├── workers/

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=5000

DB_USER=your_user
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=distributed_job_queue_db

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

### Start Server

```bash
npm run dev
```

### Start Workers

```bash
node src/workers/emailWorker.js
node src/workers/reportWorker.js
node src/workers/imageWorker.js
```

---

## Future Improvements

- Authentication & Authorization
- User-specific Job History
- Docker Support
- Kubernetes Deployment
- Distributed Worker Scaling
- Cloud Deployment
- Advanced Monitoring

---

## Author

**Yahya**

Backend-focused distributed systems project demonstrating asynchronous processing, worker architecture, queue management, retries, validation, analytics, and monitoring.
