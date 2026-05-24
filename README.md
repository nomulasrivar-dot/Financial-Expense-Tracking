# Financial Expense Tracking & Analytics 📊

A modern, full-stack personal finance and expense analytics web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Designed to provide end-to-end financial intelligence through interactive data visualization, secure authentication, and cloud-native architecture.

---

## 🚀 Key Features

- **🔐 Dual Authentication & Security**: Secure JSON Web Token (JWT) stateless auth and Google OAuth 2.0 social login with bcrypt password hashing.
- **💳 Expense & Income Tracking**: Comprehensive transaction logging with dynamic multi-tier categorization (Food, Transport, Housing, Utilities, Entertainment, Salary, etc.).
- **📈 Real-Time Data Visualization**: Interactive Chart.js dashboards rendering category distribution (Doughnut charts) and monthly cash flow trends (Bar charts).
- **⚡ High-Performance Architecture**: Compound MongoDB indexing on `{ user: 1, date: -1 }` ensuring millisecond queries under heavy transaction history.
- **☁️ Cloud-Native Deployment**: Production-ready configurations for **Render** (Node.js web service) and **MongoDB Atlas** (distributed cloud database).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router DOM, Chart.js, Lucide Icons, Axios |
| **Backend** | Node.js, Express.js, RESTful APIs |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Auth** | JWT (JSON Web Tokens), Google OAuth 2.0, bcryptjs |
| **Hosting & CI/CD** | Render, MongoDB Atlas |

---

## 📁 Repository Structure

```text
financial-expense-tracking/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection setup
│   │   ├── controllers/     # Auth, Transaction, Analytics business logic
│   │   ├── middleware/      # JWT route protection middleware
│   │   ├── models/          # User and Transaction Mongoose schemas
│   │   ├── routes/          # RESTful endpoint definitions
│   │   └── server.js        # Express app initialization
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/      # TransactionForm, TransactionList, AnalyticsCharts
│   │   ├── context/         # AuthContext state management
│   │   ├── pages/           # Dashboard, Login, Register views
│   │   ├── services/        # Axios API client & interceptors
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## ⚡ Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas cluster or local MongoDB instance

### 2. Environment Variables
Create a `.env` file inside the `backend/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
```

### 3. Installation & Run
```bash
# Clone the repository
git clone https://github.com/nomulasrivar-dot/Financial-Expense-Tracking.git
cd Financial-Expense-Tracking

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Run backend (from backend/)
npm start

# Run frontend (from frontend/)
npm run dev
```

---

## 📡 REST API Reference

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Authenticate and retrieve JWT | No |
| `GET` | `/api/transactions` | Fetch user transactions (filterable) | **Yes** |
| `POST` | `/api/transactions` | Record new transaction | **Yes** |
| `DELETE` | `/api/transactions/:id` | Remove transaction | **Yes** |
| `GET` | `/api/analytics` | Fetch monthly breakdown & category stats | **Yes** |

---

## 👥 Group Project Contribution
**Nomula Srivar Reddy (Co-Author & Full-Stack Lead)**
- Designed and documented RESTful API endpoints for transaction lifecycle and analytical aggregations.
- Engineered JWT authentication middleware and password hashing workflows.
- Implemented responsive Chart.js analytics dashboards on the React frontend.
- Managed Render continuous deployment pipeline connected to MongoDB Atlas.

---

## 👨‍💻 Author
**Nomula Srivar Reddy**  
- GitHub: [@nomulasrivar-dot](https://github.com/nomulasrivar-dot)  
- LinkedIn: [in/srivar-reddy-nomula](https://www.linkedin.com/in/srivar-reddy-nomula)
