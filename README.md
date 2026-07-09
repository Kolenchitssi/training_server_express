server ExpressJS for training.

## JWT auth middleware

All routes under `/api/*` are protected with JWT verification middleware.

Public auth routes are available under `/api/auth/*`.

### What is validated

- token exists in `Authorization` header (`Bearer <token>`)
- token signature is valid (`JWT_SECRET` is used)
- token expiration (`exp`) is checked on each request

### Required environment variable

Set `JWT_SECRET` in your `.env` file:

```env
JWT_SECRET=your_strong_secret_here
```

### Request example

```http
GET /api/users HTTP/1.1
Host: localhost:3000
Authorization: Bearer <your_jwt_token>
```

### Get test token

Use this endpoint to get a test token for local development:

```http
POST /api/auth/mock-login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
	"sub": "123",
	"email": "dev@example.com",
	"role": "admin",
	"expiresIn": "2h"
}
```

Response includes `accessToken`, `expiresAt`, and `expiresInSeconds`.
