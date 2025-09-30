# Task Manager App

Fullstack home assignment with **React + Express.js + Node.js**.  
Users can add, edit, delete, and toggle tasks with priorities and filters.

---

## How to Run

### Backend
```bash
cd backend
npm install
npm run dev
```
Runs on **http://localhost:4000**

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on **http://localhost:5173** (Vite default)

---

## Environment Variables

**frontend/.env**
```env
VITE_API_URL=http://localhost:4000/api
```

**backend/.env** (optional)
```env
PORT=4000
```

---

## API

**Task Model**
```js
{
  id: number,
  title: string,
  description: string,
  completed: boolean,
  createdAt: Date,
  priority: "low" | "medium" | "high"
}
```

**Endpoints**
- GET    /api/tasks  
- POST   /api/tasks  
- PUT    /api/tasks/:id  
- DELETE /api/tasks/:id  
- PATCH  /api/tasks/:id/toggle  

---

## Notes
- Data stored in memory (no DB).  
- Carousel:
  - ≤ 3 tasks → shown normally.  
  - > 3 tasks → infinite loop carousel.  
- Plain CSS only.  
