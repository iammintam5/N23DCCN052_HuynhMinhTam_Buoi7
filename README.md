# Student Management API

API quan ly sinh vien bang Express va MongoDB.

## Cai dat

```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoint chinh

- `POST /api/students`
- `GET /api/students?page=1&limit=10&major=IT`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `PATCH /api/students/:id/score`
- `GET /api/students/top?limit=5`
- `GET /api/students/stats/avg`
- `GET /api/students/search?q=keyword`
