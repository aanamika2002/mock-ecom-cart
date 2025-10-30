🛒 Mock E-Commerce Cart

A minimal full-stack mock e-commerce cart project demonstrating:

* A React frontend
* A Node.js backend
* Basic API communication

This project serves as a foundational example for understanding how e-commerce data can be exchanged between frontend and backend systems.

---

📂 Project Structure

```
mock-ecom-cart/
├── backend/
│   ├── index.js         → Backend API (Node.js + Express)
│   └── package.json     → Backend dependencies
└── frontend/
    └── App.js           → React UI for the cart
```

---

✅ Features

✅ Frontend (React)

* Displays a mock product list
* Allows adding products to cart
* Shows final cart item count
* Sends cart size to backend using `axios`

✅ Backend (Node.js)

* Receives cart item count via `/update-cart`
* Confirms cart updates

---

## ⚙️ Installation & Setup

### 📌 Prerequisites

Ensure you have installed:

* **Node.js (v16+)**
* **npm / yarn**

---

## ▶️ Running Backend

1. Open a terminal
2. Navigate to `backend/` folder:

   ```
   cd backend
   ```
3. Install dependencies:

   ```
   npm install
   ```
4. Start server:

   ```
   node index.js
   ```

✅ Server runs at:

```
http://localhost:5000
```

---

## ▶️ Running Frontend

1. Open another terminal
2. Navigate to `frontend/` folder

   ```
   cd frontend
   ```
3. Install React (if needed):

   ```
   npx create-react-app .
   ```
4. Install axios:

   ```
   npm install axios
   ```
5. Start React app:

   ```
   npm start
   ```

✅ App runs at:

```
http://localhost:3000
```

 API Endpoints

| Method | Endpoint       | Description               |
| ------ | -------------- | ------------------------- |
| POST   | `/update-cart` | Receive updated cart size |

 🧩 Tech Stack

| Layer       | Technology       |
| ----------- | ---------------- |
| Frontend    | React            |
| Backend     | Node.js, Express |
| HTTP Client | Axios            |
