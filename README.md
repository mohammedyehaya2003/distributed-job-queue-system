# Distributed Job Queue System

## Project Overview

A distributed job queue system built to process background tasks asynchronously using queues and workers.

The system supports multiple job types, retry mechanisms, rate limiting, request validation, analytics, and real-time monitoring.

This project demonstrates backend engineering concepts including asynchronous processing, worker architecture, queue management, reliability, and scalability.

---

## Features

- Job Queue Management
- Worker-Based Processing
- Email Jobs
- Report Jobs
- Image Jobs
- Retry Mechanism
- Request Validation
- Rate Limiting
- Analytics API
- PostgreSQL Integration
- Redis & BullMQ Integration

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
Dashboard

---

## Technology Stack

### Backend

- Node.js
- Express.js
- PostgreSQL
- Redis
- BullMQ

### Security & Validation

- Express Validator
- Express Rate Limit

---

## Project Structure

src/
├── config/
├── controllers/
├── db/
├── middleware/
├── queues/
├── routes/
├── services/
├── workers/

---

## API Endpoints

### Create Job

POST /jobs

### Get Jobs

GET /jobs

### Get Statistics

GET /stats

---

## Job Processing Flow

1. Client submits a job.
2. API validates request.
3. Job is added to BullMQ queue.
4. Worker picks up job.
5. Worker processes task.
6. Status is updated in PostgreSQL.
7. Dashboard displays updated information.

---

## Installation & Setup

### Clone Repository

```bash
git clone <repository-url>
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file.

```env
PORT=5000

DB_USER=your_user
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=distributed_job_queue

REDIS_HOST=localhost
REDIS_PORT=6379
```

### Start Server

```bash
npm run dev
```

### Start Worker

```bash
node src/workers/emailWorker.js
```

---

## Environment Variables

| Variable | Description |
|-----------|-------------|
| PORT | Server Port |
| DB_USER | PostgreSQL User |
| DB_PASSWORD | PostgreSQL Password |
| DB_HOST | PostgreSQL Host |
| DB_PORT | PostgreSQL Port |
| DB_NAME | PostgreSQL Database |
| REDIS_HOST | Redis Host |
| REDIS_PORT | Redis Port |

---

## Future Improvements

- Authentication & Authorization
- User-Specific Job History
- Docker Support
- Kubernetes Deployment
- Distributed Worker Scaling
- Advanced Monitoring

---

## Author

Yahya

Backend-focused distributed systems project demonstrating asynchronous job processing, worker architecture, queue management, retries, validation, analytics, and monitoring.