# CHI Fullstack Posts API Homework

Simple NestJS API for homework:
- registration
- login with JWT
- CRUD for exhibits/posts (without update)
- comments for posts
- WebSocket event on new post
- Swagger docs

## Run

```bash
npm install
npm run start:dev
```

Swagger: `http://localhost:3000/docs`

## Comments API

- `POST /exhibits/:exhibitId/comments` (JWT required)
- `GET /exhibits/:exhibitId/comments`
- `DELETE /comments/:id` (JWT required, only own comment)

## WebSocket

Socket.IO gateway works on the same host/port as API.

- Event name: `post.created`
- Sent when a new exhibit/post is created (`POST /exhibits`)
