# 🚀 TaskFlow | Full-Stack Task Management System

TaskFlow is a professional MERN-stack application featuring secure JWT authentication, a modern React UI, and a robust RESTful API. This project demonstrates full-stack integration, environment management, and cloud deployment.

## 🔗 Live Links
* **Frontend (UI):** [https://task-flow-ecru-alpha.vercel.app](https://task-flow-ecru-alpha.vercel.app)
* **Backend (API):** [https://taskflow-fs22.onrender.com](https://taskflow-fs22.onrender.com)

---

## 🛠️ Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS, Axios.
- **Backend:** Node.js, Express.js, MongoDB/Mongoose.
- **Security:** JWT (JSON Web Tokens) for session management, Bcrypt.js for password hashing.
- **Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database).

---

## 📖 API Documentation (Postman)
A complete **Postman Collection** is included in the root directory: `taskflow_postman.json`.

1.  **Import:** Open Postman and import `taskflow_postman.json`.
2.  **Auth Script:** The "Login" request includes a test script that automatically sets the `{{token}}` variable for subsequent Task CRUD requests.
3.  **Base URL:** The collection is pre-configured to point to the live Render API.

---

## 📈 Scalability Strategy
To scale this application for 100k+ active users, the following architectural improvements would be implemented:

1.  **Caching Layer:** Implement **Redis** to cache frequently accessed user task lists, reducing database load.
2.  **Database Optimization:** Apply compound indexing on `user_id` and `createdAt` fields in MongoDB for $O(1)$ search performance.
3.  **Load Balancing:** Deploy multiple Node.js instances behind an **Nginx** reverse proxy or **AWS ELB** to distribute traffic.
4.  **Microservices:** Decouple the Authentication and Task management services into independent units for granular scaling.
5.  **Horizontal Scaling:** Containerize with **Docker** and manage orchestration via **Kubernetes** for high availability.

---

## 💻 Local Setup Instructions

### 1. Clone the repo
```bash
git clone [https://github.com/rishikesh1005/TaskFlow.git](https://github.com/rishikesh1005/TaskFlow.git)
cd TaskFlow

### 2. Backend Setup
cd backend

npm install

Create a .env file with your MONGO_URI, JWT_SECRET, and PORT=5000.

npm start

### 3. Frontend Setup
cd ../frontend

npm install

Create a .env file with VITE_API_URL=http://localhost:5000/api/v1.

npm run dev