# Syntecxhub_-Role_Based_User_Management_API
A simple **RBAC + Audit Logging API** `README.md` you can drop into your repo:

***

# RBAC User Management API (Node.js + MongoDB)

Simple Node.js/Express API with:

- JWT authentication  
- Role-based access control (RBAC) with `user` and `admin` roles  
- Admin user management (block, unblock, promote, demote)  
- Audit logging for admin actions on users [coreui](https://coreui.io/answers/how-to-implement-role-based-auth-in-nodejs/)

***

## Tech Stack

- Node.js, Express  
- MongoDB, Mongoose  
- JWT (`jsonwebtoken`)  
- Password hashing (`bcryptjs`)  
- Environment variables (`dotenv`) [digitalocean](https://www.digitalocean.com/community/tutorials/nodejs-jwt-expressjs)

***

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` in project root:

```env
JWT_SECRET=-----
MONGO_URI=mongodb://localhost:27017/rbac_demo
PORT=4000
```

3. Run the server:

```bash
npm start
```

Server runs at `http://localhost:4000`.

***

## Main Endpoints

### Auth

- **POST** `/auth/signup`  
  - Body: `{ "email": "user@example.com", "password": "pass123", "role": "user" | "admin" }`  
  - Creates a user (role defaults to `user` if invalid).  

- **POST** `/auth/login`  
  - Body: `{ "email": "...", "password": "..." }`  
  - Returns: `{ "token": "<JWT>" }` with `sub` (user id) and `role` claims.
### User (example)

- **GET** `/me`  
  - Header: `Authorization: Bearer <token>`  
  - Returns current user info.

### Admin (RBAC-protected)

All require `Authorization: Bearer <admin_token>`.

- **GET** `/admin/users` – list all users (without passwords).  
- **PATCH** `/admin/users/:id/block` – block user.  
- **PATCH** `/admin/users/:id/unblock` – unblock user.  
- **PATCH** `/admin/users/:id/promote` – promote to admin.  
- **PATCH** `/admin/users/:id/demote` – demote to user.  

RBAC is enforced by middleware:

- `authRequired` – validates JWT, loads user.  
- `requireRole("admin")` – only admins can access `/admin/*` routes. 

***

## Audit Logging

Admin actions on users are logged in an `AuditLog` collection using a middleware wrapper:

- Fields: `actorId`, `action`, `targetUserId`, `metadata`, `createdAt`.  
- Example actions: `"BLOCK_USER"`, `"UNBLOCK_USER"`, `"PROMOTE_USER"`, `"DEMOTE_USER"`.

- **GET** `/audit/logs` – list recent audit logs (admin only).
