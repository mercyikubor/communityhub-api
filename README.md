# CommunityHub API

A backend REST API for managing community organizations — churches, fellowships, NGOs, clubs, and student associations. CommunityHub API helps organizations manage their members, departments, events, attendance, and announcements through a clean, well-structured set of endpoints.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Contributors](#contributors)

## Features

- **Member Management** — Register, view, update, and manage community members
- **Department Management** — Organize members into departments with designated leaders
- **Event Management** — Create and manage community events, including flyer uploads
- **Attendance Management** — Record and track member attendance per event
- **Announcement Management** — Post announcements to all members or specific departments
- **Authentication** — Secure signup/login with email verification (OTP) and JWT-based sessions
- **Role-Based Access Control** — Admin-only actions for creating, updating, and deleting core resources
- **File Uploads** — Profile pictures, event flyers, and announcement attachments via Cloudinary
- **Data Validation** — Request validation on every write endpoint using Express Validator
- **Email Notifications** — Transactional emails (OTP verification, password reset) via Resend

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB (Mongoose ODM) |
| Authentication | JWT, bcrypt |
| Validation | Express Validator |
| File Uploads | Multer, Cloudinary |
| Email | Resend |
| API Testing | Postman |

## Project Structure

```
communityhub-api/
├── config/            # Database and Cloudinary configuration
├── controllers/        # Request handling and business logic
├── middleware/         # Auth, validation, and rate-limiting middleware
├── models/             # Mongoose schemas
├── routes/             # Express route definitions
├── seeder/             # Admin account seeding script
├── uploads/             # Multer upload configuration
├── utils/               # Helper functions (OTP generation, email sending)
├── validators/           # Express Validator rule sets
├── app.js               # Express app configuration
├── server.js             # Server entry point
└── .env.example           # Example environment variables
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A MongoDB Atlas account and cluster
- A Resend account (for email notifications)
- A Cloudinary account (for file uploads)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/mercyikubor/communityhub-api.git
   cd communityhub-api
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables
   ```bash
   cp .env.example .env
   ```
   Then fill in your own values (see [Environment Variables](#environment-variables) below).

4. Whitelist your IP address on MongoDB Atlas
   Go to your Atlas project → **Network Access** → **Add IP Address** (or allow access from anywhere for local development).

5. Start the server
   ```bash
   node server.js
   ```
   You should see:
   ```
   Server is running on port 3000
   MongoDB connected
   ```

## Environment Variables

Create a `.env` file in the project root with the following:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=your_verified_sender_email
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

See `.env.example` for reference.

## API Endpoints

All endpoints are prefixed with `/api`.

### Auth (`/api/auth`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Register a new user and member | Public |
| POST | `/verify-email` | Verify email using OTP | Public |
| POST | `/resend-verification-otp` | Resend OTP | Public |
| POST | `/login` | Log in and receive a JWT | Public |
| POST | `/request-password-reset` | Request a password reset OTP | Public |
| POST | `/reset-password` | Reset password using OTP | Public |

### Members (`/api/members`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all members | Authenticated |
| GET | `/:id` | Get a single member | Authenticated |
| PUT | `/:id` | Update a member | Authenticated / Admin |
| DELETE | `/:id` | Delete a member | Admin |

### Departments (`/api/departments`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all departments | Authenticated |
| GET | `/:id` | Get a single department | Authenticated |
| POST | `/` | Create a department | Admin |
| PUT | `/:id` | Update a department | Admin |
| DELETE | `/:id` | Delete a department | Admin |

### Events (`/api/events`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all events | Authenticated |
| GET | `/:id` | Get a single event | Authenticated |
| POST | `/` | Create an event | Admin |
| PUT | `/:id` | Update an event | Admin |
| DELETE | `/:id` | Delete an event | Admin |

### Attendance (`/api/attendance`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all attendance records (supports `?eventId=` and `?memberId=` filters) | Authenticated |
| GET | `/:id` | Get a single attendance record | Authenticated |
| POST | `/` | Record attendance for a member at an event | Admin |
| PUT | `/:id` | Update/correct an attendance record | Admin |
| DELETE | `/:id` | Delete an attendance record | Admin |

### Announcements (`/api/announcements`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/` | Get all announcements (supports `?status=` and `?targetAudience=` filters) | Authenticated |
| GET | `/:id` | Get a single announcement | Authenticated |
| POST | `/` | Create an announcement | Admin |
| PUT | `/:id` | Update an announcement | Admin |
| DELETE | `/:id` | Delete an announcement | Admin |

## Authentication

CommunityHub API uses JWT-based authentication.

1. Register a new account via `POST /api/auth/register`
2. Verify your email using the OTP sent to your inbox via `POST /api/auth/verify-email`
3. Log in via `POST /api/auth/login` to receive a JWT token
4. Include the token on all protected requests as a Bearer token:
   ```
   Authorization: Bearer <your_token>
   ```

Admin-only endpoints require the logged-in user's account to have the `admin` role.

## Contributors

| Name | Matric Number | Role |
|---|---|---|
| Mercy Ikubor | BAD/2026/TC-7/0016 | Authentication, Member Management, Event Management, File Uploads |
| Michael Samuel Oche (Samstar) | BAD/2026/TC-7/0175 | Department Management, Attendance Management, Announcement Management |

Built as a Backend Engineering capstone project at the Federal University of Technology, Minna (FUTMinna).