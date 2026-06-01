# Secure Notes App

A full-stack Secure Notes application built with React, Node.js, Express, MongoDB, JWT authentication, bcrypt password hashing, and client-side AES encryption for note content.

## Features

- User registration and login
- JWT access-token authentication
- Refresh-token flow with token rotation
- Protected notes API
- Create, list, search, and delete notes
- Client-side AES encryption before note content is sent to the backend
- MongoDB storage for encrypted notes
- Password hashing with bcrypt
- Input validation with `express-validator`
- Basic security middleware with `helmet`, CORS, and JSON body size limits
- Responsive React UI using Tailwind CSS
- Postman collection included

## Project Structure

```text
secure-notes-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── validators/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── postman/
│   └── Secure Notes App.postman_collection.json
├── docker-compose.yml
└── README.md
```

## Prerequisites

Install these locally:

- Node.js 18+
- npm
- MongoDB, or Docker if you want to use the included `docker-compose.yml`

## 1. Start MongoDB

Option A: using Docker:

```bash
docker compose up -d
```

Option B: use your local MongoDB server and update `MONGO_URI` in `backend/.env`.

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

Example `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/secure_notes_app
JWT_SECRET=replace_this_access_secret
JWT_REFRESH_SECRET=replace_this_refresh_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN_DAYS=7
CLIENT_URL=http://localhost:5173
```

## 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Example `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## How Encryption Works

The app derives a local encryption key from the user's email and password in the browser using PBKDF2. Note content is encrypted with AES before it is sent to the backend.

The backend stores only encrypted note content. The server never receives the note encryption key.

Because the encryption key is only available after login, users may need to log in again if they refresh after browser storage is cleared.

## API Endpoints

The backend exposes the assignment endpoints at root level and also supports the same endpoints under `/api`.

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| POST | `/register` | Create user and return tokens | No |
| POST | `/login` | Authenticate user and return tokens | No |
| POST | `/refresh-token` | Rotate refresh token and return new tokens | No |
| POST | `/logout` | Revoke refresh token | No |
| GET | `/notes` | Fetch current user's notes | Yes |
| POST | `/notes` | Add encrypted note | Yes |
| DELETE | `/notes/:id` | Delete a note | Yes |

## API Request Examples

### Register

```http
POST /register
Content-Type: application/json

{
  "email": "demo@example.com",
  "password": "Password123"
}
```

### Login

```http
POST /login
Content-Type: application/json

{
  "email": "demo@example.com",
  "password": "Password123"
}
```

### Add Note

```http
POST /notes
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "title": "Private Note",
  "content": "AES_ENCRYPTED_STRING_FROM_CLIENT"
}
```

### Get Notes

```http
GET /notes
Authorization: Bearer <accessToken>
```

### Delete Note

```http
DELETE /notes/<noteId>
Authorization: Bearer <accessToken>
```

## Postman Collection

Import this file into Postman:

```text
postman/Secure Notes App.postman_collection.json
```

The collection includes:

- Register
- Login
- Refresh token
- Get notes
- Add encrypted note
- Delete note
- Logout

After login or register, collection tests save `accessToken` and `refreshToken` automatically.

## GitHub Submission Steps

```bash
git init
git add .
git commit -m "Build secure notes app"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

Submit the GitHub repository link with this README and the Postman collection.
