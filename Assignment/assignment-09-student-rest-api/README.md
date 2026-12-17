# Assignment 9 - Student REST API

Express and MongoDB REST API.

```bash
npm install
Copy-Item .env.example .env
npm start
```

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/students` | Add `{ "name", "age", "course" }` |
| GET | `/students` | List students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |
