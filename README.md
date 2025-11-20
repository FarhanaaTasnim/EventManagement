# Event Management Backend (Express + MongoDB)

## Features
- User registration
- User login (JWT stored in httpOnly cookie)
- Get and update logged-in user profile
- Create / Read / Update / Delete events (only by authenticated users; updates/deletes only by creator)

## Run locally
1. Copy `.env.example` to `.env` and set values (MONGO_URI, JWT_SECRET)
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

## API Endpoints (base: /api)
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/users/me
- PUT /api/users/me
- GET /api/events
- POST /api/events
- GET /api/events/:id
- PUT /api/events/:id
- DELETE /api/events/:id

Authentication: JWT is expected in httpOnly cookie named by COOKIE_NAME (default `token`) or Authorization Bearer header.
