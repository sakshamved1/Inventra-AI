# 📦 Inventra AI

<div align="center">

![MERN](https://img.shields.io/badge/Stack-MERN-3C873A?style=for-the-badge)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-8E75C4?style=for-the-badge&logo=google)
![License](https://img.shields.io/badge/License-ISC-orange?style=for-the-badge)

### AI-Powered Inventory Management & Intelligence Platform

Manage products, monitor stock, analyze inventory health, and make smarter business decisions with AI-powered insights.

[Features](#-features) • [Architecture](#-system-architecture) • [Installation](#-getting-started)

</div>

---

## 📖 Overview

**Inventra AI** is a modern inventory management platform built using the MERN stack, enhanced with Google Gemini AI.

It combines essential inventory operations with intelligent analytics, allowing businesses to manage products, track stock movements, identify inventory risks, and interact with their inventory data through natural language queries.

The platform also features administrator-controlled user approvals and granular Role-Based Access Control (RBAC) for secure team collaboration.

---

## ✨ Features

### 🌐 Public Landing Page
- Modern, responsive interface with neomorphic design.
- 3D warehouse-inspired visual centerpiece.
- Interactive AI command console.
- Dedicated login and registration navigation.

### 📊 Inventory Dashboard
- Total products and inventory valuation.
- Low-stock alerts and inventory health score.
- Recent inventory transactions.
- Interactive analytics and charts.

### 📦 Product & Inventory Management
- Create, edit, delete, and search products.
- Category filtering and SKU management.
- Stock In and Stock Out operations.
- Minimum stock thresholds and low-stock detection.
- Transaction history and stock movement tracking.

### 🤖 AI Inventory Assistant
Powered by **Google Gemini AI**, the assistant uses relevant inventory data to answer questions and provide contextual insights.

Example queries:
- Which products need restocking?
- Are there any overstocked products?
- What is my current inventory valuation?
- Summarize the overall inventory health.

### 🛡️ Admin Panel & RBAC
- Administrator approval for new registrations.
- User directory with search and filtering.
- Individual permission management.
- Configurable View, Add, Edit, and Delete permissions.
- Protected routes and API authorization.

---

## 🖥️ Application Preview

Add actual application screenshots to showcase the interface.

| Landing Page | Dashboard |
|---|---|
| ![Landing Page](screenshots/landing.png) | ![Dashboard](screenshots/dashboard.png) |

| Inventory Management | Admin Panel |
|---|---|
| ![Inventory](screenshots/inventory.png) | ![Admin Panel](screenshots/admin.png) |

| AI Assistant |
|---|
| ![AI Assistant](screenshots/ai-assistant.png) |

---

## 🏗️ System Architecture

Inventra AI follows a client-server architecture with MongoDB as its database and Google Gemini for AI-powered analysis.

```text
             CLIENT
       React + Vite + Tailwind
                |
             REST API
                |
                v
        NODE.JS + EXPRESS
                |
       +--------+--------+
       |        |        |
      Auth   Products  Transactions
       |        |        |
       +--------+--------+
                |
          MONGODB
                |
         AI SERVICE
                |
          GEMINI API
                |
         AI INSIGHTS
```

---

## 💻 Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State Management | Zustand |
| Routing | React Router |
| HTTP Client | Axios |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| AI Integration | Google Gemini API |

---

## 📁 Project Structure

```text
Inventra-AI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   └── package.json
│
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB (Local or MongoDB Atlas)
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Inventra-AI.git
cd Inventra-AI
```

### 2. Configure Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Start the Backend

```bash
cd backend
npm install
npm run dev
```

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔐 Security

- JWT-based authentication.
- Password hashing.
- Protected frontend routes.
- Backend authentication and authorization middleware.
- Administrator-controlled account approval.
- Granular Role-Based Access Control.
- Environment-based API key management.

---

## 🚀 Future Enhancements

- QR Code and Barcode Scanning.
- Multi-Warehouse Management.
- Supplier and Purchase Order Management.
- AI-Based Demand Forecasting.
- Email Notifications.
- Advanced Inventory Analytics.
- PDF and Excel Report Export.

---

## 📄 License

This project is licensed under the **ISC License**.

See the [LICENSE](LICENSE) file for details.

---

<div align="center">

### Built with ❤️ using the MERN Stack & Google Gemini AI

**Inventra AI — Making Inventory Management Smarter.**

</div>