# URBNLACE — AI-Powered Full-Stack Marketplace

**URBNLACE** is a full-stack MERN e-commerce and peer-to-peer marketplace platform supporting retail shopping, P2P resale, and product rentals. Built with an MVC backend architecture, it integrates **Google Gemini AI** for intelligent fit/sizing recommendations and automated product description generation, **Cloudinary** for cloud media management, and **Razorpay** for secure online payments.

---

## Live Deployment

- **Backend API (Render):** https://marketplace-project-brbf.onrender.com
- **Retail Products Endpoint:** https://marketplace-project-brbf.onrender.com/api/products/retail
- **Frontend (Live App):** `<Add your hosted frontend URL here>`

---

## Key Features

- **The Vault (Retail Storefront):** Curated retail product catalog with responsive dark-mode UI and category browsing.
- **List Item / Seller Flow (`/sell`):** Authenticated users can list items with cloud image uploads and AI-assisted descriptions.
- **Google Gemini AI Integration:**
  - **Fit-Intelligence Sizing System:** Recommends optimal sizing based on user measurements and preferences.
  - **AI Description Generator:** Automatically generates polished product descriptions from basic item details.
- **P2P Resale & Product Rentals:** Supports peer-to-peer listings with location-based discovery, real-time chat, and rental workflows.
- **Authentication & Security:** JWT-based authentication, protected API routes, and persistent user sessions.
- **Cart & Razorpay Checkout:** Full shopping cart management integrated with Razorpay order creation and payment verification.
- **Cloud Image Pipeline:** Automated image upload, optimization, and CDN delivery via Cloudinary.

---

## Tech Stack & Core Concepts

| Layer | Technologies & Concepts |
| :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS, React Router DOM, Axios, LocalStorage Session Management |
| **Backend** | Node.js, Express.js, MVC Architecture (Models, Routes, Controllers), RESTful APIs, CORS, Custom Middleware |
| **Database** | MongoDB, MongoDB Atlas (Cloud), Mongoose ODM, Schema Design |
| **AI & Third-Party APIs** | Google Gemini API, Cloudinary (Image Upload & CDN), Razorpay (Payment Gateway) |
| **Auth & Security** | JSON Web Tokens (JWT), Environment Variables (`dotenv`), Password Hashing |
| **Deployment & DevOps** | Git & GitHub, Render (Backend Auto-Deploy), Cloud Frontend Hosting |

---

## System Architecture & Pipelines

### 1. Request–Response Pipeline (MVC Pattern)

```text
[React Frontend (Vite + Tailwind CSS)]
        │  (Axios HTTP Request via frontend/src/services/api.js)
        ▼
[Express.js Server & Routes (/api/*)]
        │  (JWT Auth & Validation Middleware)
        ▼
[Controllers (Business Logic)]
   ├──► [MongoDB Atlas (Mongoose Models)]  --> Data Persistence
   ├──► [Google Gemini API]                --> AI Sizing & Descriptions
   ├──► [Cloudinary]                       --> Image Storage & CDN URLs
   └──► [Razorpay API]                     --> Payment Processing
        │
        ▼
[JSON Response back to React UI]
```

### 2. CI/CD Deployment Pipeline

```text
Local Development (VS Code)
   │  git push origin main
   ▼
GitHub Repository (sonu-saah/marketplace-project)
   ├──► Render Web Service (Root: /backend | Build: npm install | Start: npm start)
   │       └──► Connects to MongoDB Atlas (Network Access: 0.0.0.0/0)
   └──► Frontend Hosting (Root: /frontend | Build: npm run build)
           └──► Connects to Live Render API via frontend/src/services/api.js
```

---

## Folder Structure

```text
Marketplace-project/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB Atlas, Cloudinary, and Razorpay configurations
│   │   ├── controllers/     # Business logic (product.controller.js, auth, orders, AI)
│   │   ├── middleware/      # JWT authentication and file upload middleware
│   │   ├── models/          # Mongoose schemas (User, Product, Order, etc.)
│   │   ├── routes/          # Express API routes (product.routes.js, auth.routes.js, etc.)
│   │   └── index.js         # Server entry point (Express app, CORS, DB connection)
│   ├── .env                 # Local environment variables (gitignored)
│   └── package.json         # Backend dependencies & start/dev scripts
│
├── frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components (Navbar.jsx, ProductCard, etc.)
│   │   ├── pages/           # Application pages (Home, Shop.jsx, Sell, Cart, Login, Register, Profile)
│   │   ├── services/        # Axios instance (api.js) pointing to live backend URL
│   │   ├── App.jsx          # Main React Router setup
│   │   ├── main.jsx         # React DOM entry point
│   │   └── index.css        # Tailwind CSS directives & global styles
│   ├── vite.config.js       # Vite configuration
│   └── package.json         # Frontend dependencies & scripts
│
└── README.md
```

---

## Core API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check (`Welcome to Backend API! Database Connected Successfully.`) |
| `GET` | `/api/products/retail` | Fetch all retail products |
| `POST` | `/api/products` | Create / list a new product |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT |
| `POST` | `/api/ai/...` | Google Gemini AI size recommendation / description generation |
| `POST` | `/api/payment/...` | Razorpay order creation & payment verification |

---

## Environment Variables

Create a `.env` file inside `backend/` (and add the same keys in your Render Dashboard under **Environment**):

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/urbnlace?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key

GEMINI_API_KEY=your_google_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_secret
```

---

## Local Setup & Installation

### 1. Clone the Repository
```bash
git clone [https://github.com/sonu-saah/marketplace-project.git](https://github.com/sonu-saah/marketplace-project.git)
cd marketplace-project
```

### 2. Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
*Runs on `http://localhost:5000` (use `npm start` for production).*

### 3. Start the Frontend Server
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
*Runs on `http://localhost:5173`.*

---

## Author

**Sonu Kumar Sah**
- GitHub: [@sonu-saah](https://github.com/sonu-saah)
