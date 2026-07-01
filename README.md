# Teacher Session Booking Backend

## Overview

This project is a RESTful backend application for a Teacher Session Booking platform built using **Node.js**, **TypeScript**, **Express.js**, **MongoDB**, and **Mongoose**.

The application allows teachers to create available session slots, users to book those sessions, and completed sessions to be tracked in the user's session history.

---

## Tech Stack

* Node.js
* TypeScript
* Express.js
* MongoDB
* Mongoose
* Zod (Request Validation)
* dotenv

---

## Features

* Create Users
* Create Teachers
* Create Teacher Sessions
* View Available Sessions
* Book Sessions
* Mark Sessions as Completed
* View User Session History
* MongoDB Aggregation Pipeline
* Global Error Handling
* Request Validation
* Environment Variable Configuration

---

## Project Structure

```text
src/
│
├── config/
│   └── db.ts
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│
├── services/
│
├── utils/
│
├── validations/
│
├── app.ts
└── server.ts
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project directory

```bash
cd teacher-booking-backend
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Example

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/teacher-booking
```

---

## Running the Application

Development Mode

```bash
npm run dev
```

Build

```bash
npm run build
```

Production

```bash
npm start
```

---

## Database Collections

### User

| Field      | Type            |
| ---------- | --------------- |
| fullName   | String          |
| email      | String (Unique) |
| phone      | String          |
| timestamps | Automatic       |

---

### Teacher

| Field          | Type      |
| -------------- | --------- |
| fullName       | String    |
| email          | String    |
| specialization | String    |
| experience     | Number    |
| timestamps     | Automatic |

---

### Session

| Field       | Type                           |
| ----------- | ------------------------------ |
| teacherId   | ObjectId                       |
| userId      | ObjectId                       |
| startTime   | Date                           |
| endTime     | Date                           |
| status      | AVAILABLE / BOOKED / COMPLETED |
| completedAt | Date                           |
| timestamps  | Automatic                      |

---

## API Endpoints

### User APIs

### Create User

```http
POST /users
```

---

### Get User Sessions

```http
GET /users/:id/sessions
```

Returns

* Upcoming Sessions
* Completed Sessions

Implemented using **MongoDB Aggregation Pipeline**.

---

### Teacher APIs

### Create Teacher

```http
POST /teachers
```

---

### Session APIs

### Create Session

```http
POST /sessions
```

Rules

* Teacher must exist.
* End time must be greater than start time.
* Default status is **AVAILABLE**.

---

### Get Available Sessions

```http
GET /sessions/available?dateTimestamp=<timestamp>
```

Returns all available sessions for the specified date.

Implemented using **MongoDB Aggregation Pipeline**.

---

### Book Session

```http
POST /sessions/:id/book
```

Rules

* User must exist.
* Session must exist.
* Session must be AVAILABLE.
* A booked session cannot be booked again.

---

### Complete Session

```http
PATCH /sessions/:id/complete
```

Rules

* Session must exist.
* Only BOOKED sessions can be completed.

---

## Error Handling

The project uses centralized error handling through Express middleware.

Custom application errors are handled using a custom `ApiError` class.

Validation errors are handled using **Zod**.

---

## Validation

Incoming requests are validated using **Zod** middleware before reaching the controller.

Validation includes:

* Required fields
* Email format
* Phone number validation
* Date validation
* Route parameter validation

---

## Architecture

```text
Request
   │
   ▼
Route
   │
   ▼
Validation Middleware
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
MongoDB
   │
   ▼
Global Error Handler
   │
   ▼
Response
```

---

## HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Resource Created      |
| 400  | Bad Request           |
| 404  | Resource Not Found    |
| 409  | Conflict              |
| 500  | Internal Server Error |

---

## API Testing

All APIs can be tested using the provided Postman Collection.

---

## Future Improvements

* Authentication using JWT
* Role-based Authorization
* Pagination
* Session Cancellation
* Unit and Integration Tests
* Docker Support
* CI/CD Pipeline
* API Documentation using Swagger

---

## Author

**Abhishek Kumar Singh**
