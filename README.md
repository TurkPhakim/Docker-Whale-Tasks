# 🐳 Docker Whale Tasks

**Whale Tasks** is a full-stack CRUD task management demo built with **Angular**, **Express.js**, and **MySQL**, running entirely on **Docker Compose**.  
The project focuses on clean architecture, real-world UI/UX patterns, and a playful whale-themed design.

---

## ✨ Features

- ✅ Create / Read / Update / Delete (CRUD) tasks
- 🐳 Whale-themed modern UI
- 🧩 Angular Standalone Components
- 🪟 Custom confirmation modal (Delete)
- 🎉 Success modal with auto-close (3 seconds)
- 🐬 Status & priority badges
- 🔄 Real-time data refresh
- 📦 Docker Compose for full-stack setup

---

## 🛠 Tech Stack

### Frontend

- **Angular (Standalone Components)**
- HTML / CSS (custom styling, no UI framework)
- FormsModule (template-driven forms)

### Backend

- **Node.js**
- **Express.js**
- RESTful API

### Database

- **MySQL**

### DevOps

- **Docker**
- **Docker Compose**

---

## 📁 Project Structure

```text
Docker-Whale-Tasks/
│
├── frontend/                   # Angular application
│   ├── app/
│   │   └── whale-tasks/         # Main feature component
│   │       ├── whale-tasks.component.ts
│   │       ├── whale-tasks.component.html
│   │       └── whale-tasks.component.css
│   └── Dockerfile
│
├── backend/                    # Express API
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── server.js
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### 1️⃣ Prerequisites

Make sure you have installed:

- Docker
- Docker Compose

---

### 2️⃣ Run the Project

```bash
docker-compose up --build
```

---

### 3️⃣ Access the Application

| Service     | URL                   |
| ----------- | --------------------- |
| Frontend    | http://localhost:4200 |
| Backend API | http://localhost:3000 |

---

## 🧪 API Endpoints (Example)

```http
GET    /tasks
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id
```

---

## 🎨 UI Preview

- Create & edit tasks with status and priority
- Confirmation modal before deleting
- Success notification after create / update / delete
- Responsive layout (desktop & mobile)

---

## 📌 Learning Goals

This project was built to practice and demonstrate:

- Full-stack CRUD workflow
- Angular Standalone architecture
- Clean UI/UX without external UI libraries
- Docker-based development environment
- Separation of frontend & backend concerns

---

## 📄 License

This project is for **learning and demonstration purposes only**.

---

## 🙌 Author

**Phakim Sanguanpat**  
GitHub: https://github.com/TurkPhakim
