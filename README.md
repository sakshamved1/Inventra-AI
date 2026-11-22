# 📦 Inventra AI

<div align="center">

![MERN Stack](https://img.shields.io/badge/Stack-MERN-3C873A?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-8E75C4?style=for-the-badge&logo=google)
![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react)
![Styling](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwindcss)
![Authentication](https://img.shields.io/badge/Auth-JWT%20%2B%20RBAC-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-orange?style=for-the-badge)

### AI-Powered Inventory Management & Intelligence Platform

A modern inventory management system built with the MERN stack, combining real-time inventory monitoring, intelligent stock analysis, role-based access control, and conversational AI powered by Google Gemini.

[Features](#-key-features) • [Architecture](#-system-architecture) • [Installation](#-getting-started) • [Tech Stack](#-technology-stack)

</div>

---

## 📖 Overview

**Inventra AI** is an AI-powered inventory management platform designed to simplify inventory operations and help businesses make informed stock management decisions.

Traditional inventory systems primarily focus on storing product information and recording stock movements. Inventra AI extends these capabilities by combining inventory analytics, automated stock monitoring, and AI-powered insights in a unified platform.

With Inventra AI, users can manage product catalogs, monitor stock levels, track inventory transactions, evaluate inventory health, and interact with an AI assistant to understand their inventory data through natural language queries.

The platform also includes an administrator-controlled approval workflow and granular Role-Based Access Control (RBAC), providing greater control over team access and inventory operations.

### 🎯 Core Objectives

- Simplify day-to-day inventory management.
- Identify low-stock and potential overstock situations.
- Provide meaningful insights from inventory data.
- Improve operational visibility through interactive dashboards.
- Enable secure collaboration through configurable permissions.
- Make inventory information easier to understand using conversational AI.

---

## ✨ Key Features

### 1. 🌐 Public AI Landing Page

A modern public-facing landing page introduces the platform before users access the application.

- Clean, minimalist interface with neomorphic design elements.
- 3D isometric warehouse-inspired visual centerpiece.
- Feature highlights explaining the platform's capabilities.
- Interactive AI command console demonstrating inventory queries.
- Dashboard-inspired metrics and visual indicators.
- Dedicated registration and login navigation.

### 2. 📊 Operations Dashboard

A centralized dashboard providing an overview of inventory performance and operational activity.

- **Total Products:** View the number of products registered in the system.
- **Inventory Valuation:** Monitor the overall value of available inventory.
- **Low Stock Alerts:** Identify products requiring replenishment.
- **Inventory Health Score:** Understand the overall condition of inventory.
- **Recent Transactions:** Review the latest stock movements.
- **Interactive Analytics:** Visualize inventory information through Recharts.

### 3. 🤖 AI Inventory Assistant

Integrates Google's Gemini AI to provide conversational access to inventory information.

Users can ask questions in natural language instead of manually searching through product records.

**Example queries:**

- Which products are running low on stock?
- Which products need immediate restocking?
- Are there any overstocked products?
- What is the current inventory valuation?
- Summarize the overall inventory health.
- Which products have the highest stock value?

**How it works:**

1. The user submits a natural language question.
2. The backend retrieves relevant inventory information.
3. Relevant inventory context is prepared for the AI model.
4. Google Gemini processes the question with the supplied context.
5. The assistant returns a contextual response.

This approach connects AI-generated recommendations with the application's inventory data rather than relying solely on general AI knowledge.

### 4. 📦 Product Catalog Management

A centralized product management module for maintaining inventory records.

- Create new products.
- Edit existing product information.
- Delete products.
- Search products by name or SKU.
- Filter products by category.
- Manage unique SKU identifiers.
- Configure product pricing.
- Set minimum stock thresholds.
- Validate product forms before submission.

### 5. 📈 Inventory & Stock Management

Monitor stock availability and record inventory movements.

**Stock operations:**

- Stock In — Record incoming inventory.
- Stock Out — Record outgoing inventory.
- Update stock quantities through recorded transactions.
- Monitor current stock levels.
- Identify low-stock products.
- Track historical inventory movements.

**Stock classifications:**

| Status | Description |
|---|---|
| In Stock | Quantity is above the minimum threshold |
| Low Stock | Quantity has reached or fallen below the configured threshold |
| Out of Stock | No inventory is currently available |

### 6. 🧾 Inventory Transaction History

Maintain a history of inventory movements for operational transparency.

- Record inbound and outbound stock movements.
- Store transaction quantities.
- Maintain transaction reasons.
- Associate transactions with products and users.
- Record transaction timestamps.
- Review recent and historical inventory activity.

Each transaction provides a traceable record of inventory changes, helping administrators understand how stock levels have changed over time.

### 7. 🛡️ Admin Dashboard & Role-Based Access Control

Inventra AI includes an administrator-controlled user approval and permission management system.

**User approval workflow:**

```text
User Registration
       |
       v
Pending Approval
       |
       v
Admin Reviews Application
       |
       v
Account Approved
       |
       v
Permissions Assigned
       |
       v
Access Granted
```

**Admin Panel capabilities:**

- View total registered accounts.
- Monitor pending approval requests.
- View approved users.
- Search users by name or email.
- Filter users by account status and role.
- Approve pending user registrations.
- Configure individual user permissions.
- Manage administrative access.

**Granular permissions:**

| Permission | Capability |
|---|---|
| View | Access inventory and product information |
| Add | Create new inventory records |
| Edit | Modify existing product information |
| Delete | Remove product records |

Administrators can configure permissions individually, allowing different team members to have different levels of access.

---

## 🏗️ System Architecture

Inventra AI follows a client-server architecture using the MERN stack.

```text
                  CLIENT BROWSER
                         |
                         |
          React + Vite + Tailwind CSS
             Framer Motion + Zustand
                         |
                    HTTP / REST
                         |
                         v
                EXPRESS.JS SERVER
                         |
             +-----------+-----------+
             |           |           |
             v           v           v
          Auth       Products    Transactions
        Controller   Controller   Controller
             |           |           |
             +-----------+-----------+
                         |
                         v
                  AI SERVICE LAYER
                         |
                  Google Gemini API
                         |
                         v
                  AI-Generated
                    Insights

                         |
                         v
                  MONGODB DATABASE
                         |
              +----------+----------+
              |          |          |
             Users    Products   Transactions
```

### Application Architecture Layers

| Layer | Responsibility |
|---|---|
| Frontend | User interface, navigation and application state |
| API Layer | HTTP requests and communication between frontend and backend |
| Controllers | Application logic and request handling |
| Middleware | Authentication, authorization and permission checks |
| Models | MongoDB schemas and database interactions |
| Services | External AI integration and supporting business logic |
| Database | Persistent storage of users, products and transactions |

---

## 📡 REST API Documentation

The following endpoints describe the application's API structure.

### Authentication & User Management

Base route: `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Register a new user |
| POST | `/login` | Public | Authenticate a user |
| GET | `/me` | Authenticated | Retrieve current user information |
| GET | `/users` | Admin | Retrieve registered users |
| PUT | `/users/:id/approve` | Admin | Approve a pending account |
| PUT | `/users/:id/permissions` | Admin | Update user permissions |

### Product Management

Base route: `/api/products`

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| GET | `/` | View | Retrieve products |
| GET | `/summary` | View | Retrieve inventory summary |
| GET | `/low-stock` | View | Retrieve low-stock products |
| GET | `/:id` | View | Retrieve product details |
| POST | `/` | Add | Create a product |
| PUT | `/:id` | Edit | Update product information |
| DELETE | `/:id` | Delete | Remove a product |

### Inventory Transactions

Base route: `/api/transactions`

| Method | Endpoint | Permission | Description |
|---|---|---|---|
| POST | `/` | Add / Edit | Record stock movement |
| GET | `/` | View | Retrieve transaction history |
| GET | `/recent` | View | Retrieve recent transactions |
| GET | `/product/:productId` | View | Retrieve product transaction history |

### Artificial Intelligence

Base route: `/api/ai`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/insights` | View | Generate AI-powered inventory insights |
| GET | `/health-score` | View | Retrieve inventory health assessment |

---

## 💻 Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Typography | Plus Jakarta Sans |
| Icons | Material Symbols |
| Animations | Framer Motion |
| State Management | Zustand |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Data Visualization | Recharts |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| AI Integration | Google Gemini API |
| API Architecture | REST |

---

## 📁 Project Directory Structure

```text
Inventra-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── UI.jsx
│   │   │
│   │   ├── context/
│   │   │   └── authStore.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Inventory.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── AIAssistant.jsx
│   │   │   ├── AdminPanel.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── transactionController.js
│   │   │   └── aiController.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   └── Transaction.js
│   │   │
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── geminiService.js
│   │   │
│   │   ├── utils/
│   │   │   └── permissions.js
│   │   │
│   │   └── server.js
│   │
│   └── package.json
│
└── README.md
```

---

## ⚡ Getting Started

Follow these instructions to run Inventra AI locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas)
- npm (included with Node.js)
- [Google AI Studio API Key](https://aistudio.google.com/) for Gemini integration

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Inventra-AI.git

cd Inventra-AI
```

### 2. Configure Backend Environment

Create a `.env` file inside the `backend/` directory.

```env
PORT=5000

MONGODB_URI=mongodb://localhost:27017/inventra-ai

JWT_SECRET=your_secure_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never commit your `.env` file or expose API keys in your repository.

### 3. Install Backend Dependencies

```bash
cd backend

npm install
```

### 4. Start Backend Server

```bash
npm run dev
```

The backend server should start on:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend

npm install
```

### 6. Start Frontend Application

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

---

## 🔐 Security & Access Control

Inventra AI incorporates multiple security mechanisms to protect application resources.

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Protected frontend routes.
- Backend authentication middleware.
- Role-Based Access Control.
- Individual user permission management.
- Administrator-controlled account approval.
- Restricted access to protected API endpoints.
- Environment-based configuration for sensitive credentials.

---

## 🧭 Application Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Public landing page |
| `/login` | Public | User authentication |
| `/register` | Public | New user registration |
| `/dashboard` | Protected | Inventory overview and analytics |
| `/products` | Protected | Product catalog management |
| `/inventory` | Protected | Stock monitoring |
| `/transactions` | Protected | Inventory transaction history |
| `/ai-assistant` | Protected | Conversational AI assistant |
| `/admin` | Admin | User approvals and permission management |
| `/settings` | Protected | Application settings |

---

## 📸 Application Screenshots

Visual previews of Inventra AI will be added here.

| Landing Page | Dashboard |
|---|---|
| <!-- Add landing page screenshot --> | <!-- Add dashboard screenshot --> |

| Product Management | Inventory Management |
|---|---|
| <!-- Add products screenshot --> | <!-- Add inventory screenshot --> |

| AI Assistant | Admin Panel |
|---|---|
| <!-- Add AI assistant screenshot --> | <!-- Add admin panel screenshot --> |

---

## 🚀 Future Enhancements

The following features are potential improvements planned for future development:

- QR Code and Barcode Scanning.
- Multi-Warehouse Inventory Management.
- Supplier Management.
- Purchase Order Management.
- Automated Email Notifications.
- AI-Based Demand Forecasting.
- Advanced Inventory Analytics.
- PDF and Excel Report Export.
- Detailed Audit and Activity Logs.

---

## 🤝 Contributing

Contributions, suggestions, and feature improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **ISC License**.

See the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 About Inventra AI

Inventra AI demonstrates how modern full-stack web development and Artificial Intelligence can work together to improve traditional inventory management workflows.

Built with the MERN stack and integrated with Google Gemini, the project focuses on combining practical inventory operations, intelligent insights, secure access management, and a modern user experience in one platform.

**Built with React, Node.js, Express.js, MongoDB, and Google Gemini AI.**