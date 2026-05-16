# 🏘️ Village Financial Records Management System
### நம்ம ஊர் கணக்கு — Digital Community Finance Platform

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=flat&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-4.x-000000?style=flat&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?style=flat&logo=jsonwebtokens&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat)

**A bilingual (English/Tamil) full-stack web application that digitizes traditional village financial ledgers — enabling secure donation tracking, payback management, and PDF-based audit reporting.**

[Features](#-key-features) · [Tech Stack](#️-tech-stack) · [Architecture](#️-system-architecture) · [API](#-api-reference) · [Getting Started](#-getting-started) · [ECM Concepts](#-ecm-concepts)

</div>

---

## 📌 Overview

Village communities in Tamil Nadu traditionally record financial contributions using handwritten notebooks during ceremonies such as marriages, puberty ceremonies, and piercing functions. These paper records are fragile, unsearchable, and often lead to disputes when paying back.

**This project transforms that manual process into a structured, searchable, and auditable digital system.**

```
Traditional Paper Record               →      This Application
─────────────────────────────────────────────────────────────────
Place     Name          Amount         →      Smart form + DB storage
Kurinjipadi  R. Murugan  ₹2000         →      Searchable donor record
Cuddalore  S. Arumugam  ₹3000         →      Balance tracking + status
Puliyur   R. Kumar      ₹2500         →      PDF export + audit trail
```

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🌐 **Bilingual UI** | Full English & Tamil language toggle across all screens |
| 🔐 **Secure Auth** | JWT-based login with bcrypt password encryption |
| 📍 **Smart Location Search** | Autocomplete across 200+ Tamil Nadu places with District → Taluk → Village hierarchy |
| 💸 **Payback Management** | Track returned payments with configurable bonus logic |
| 📊 **Auto Status Workflow** | Automatic Pending → Partial → Paid progression |
| 🔍 **Real-Time Search** | Instant donor record filtering by name or place |
| 📄 **PDF Export** | Generate printable financial reports and payback audit trails |
| 📱 **Responsive Design** | Mobile-first layout optimized for village users on smartphones |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 + Vite | Component-based SPA with fast dev server |
| React Router v6 | Client-side page navigation |
| Axios | HTTP client with JWT interceptor |
| jsPDF + AutoTable | Client-side PDF document generation |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js + Express | REST API server |
| MongoDB Atlas + Mongoose | Cloud document database with schema validation |
| JSON Web Token (JWT) | Stateless authentication |
| bcryptjs | Secure password hashing |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────┐
│         React Frontend          │
│  (Vite · React Router · Axios)  │
└────────────────┬────────────────┘
                 │  HTTP / JSON
                 ▼
┌─────────────────────────────────┐
│       Express REST API          │
│  JWT Middleware · Route Handlers│
└────────────────┬────────────────┘
                 │  Mongoose ODM
                 ▼
┌─────────────────────────────────┐
│         MongoDB Atlas           │
│  Users · Functions · Donations  │
│  Paybacks (Audit Trail)         │
└─────────────────────────────────┘
```

### Project Structure

```
village-finance/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT verification
│   ├── models/
│   │   ├── User.js               # Owner auth schema
│   │   ├── Function.js           # Ceremony event schema
│   │   ├── Donation.js           # Donor record schema
│   │   └── Payback.js            # Audit trail schema
│   ├── routes/
│   │   ├── auth.js               # Register / Login
│   │   ├── functions.js          # Ceremony CRUD
│   │   ├── donations.js          # Donor record CRUD
│   │   └── paybacks.js           # Payback transactions
│   ├── server.js
│   └── .env.example
│
└── frontend/src/
    ├── components/
    │   └── PlaceSearch.jsx       # Smart TN location autocomplete
    ├── context/
    │   ├── AuthContext.jsx        # Global auth state
    │   └── LangContext.jsx        # EN/TA language state
    ├── data/
    │   └── tamilnaduPlaces.js    # 200+ TN places with hierarchy
    └── utils/
        ├── api.js                # Axios API calls
        └── exportPDF.js          # PDF generation utility
```

---

## 🔄 Application Workflow

```
  1. Owner Registers / Logs In
              ↓
  2. Creates a Ceremony (Marriage · Puberty · Piercing · Birthday)
              ↓
  3. Records Donor Contributions
     [ Place (smart search) + Name + Amount ]
              ↓
  4. Dashboard Shows Live Balance Per Donor
     [ Given: ₹3000 | To Return: ₹3500 | Paid: ₹0 | Status: PENDING ]
              ↓
  5. Records Payback When Returning Money
     [ Payback stored → status auto-updates ]
              ↓
  6. Status Progression
     [ PENDING → PARTIAL → PAID ✅ ]
              ↓
  7. Export PDF Report or Audit Trail
```

---

## 📡 API Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new function owner |
| POST | `/api/auth/login` | Login and receive JWT token |

### Functions (Ceremonies)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/functions` | Get all ceremonies for logged-in owner |
| POST | `/api/functions` | Create a new ceremony |
| PUT | `/api/functions/:id` | Update ceremony details |
| DELETE | `/api/functions/:id` | Delete a ceremony |

### Donations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/donations/:functionId` | Get all donations with payback totals |
| POST | `/api/donations` | Add a donor record |
| PUT | `/api/donations/:id` | Edit a donor record |
| DELETE | `/api/donations/:id` | Delete a donor record |

### Paybacks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/paybacks/:functionId` | Fetch full payback audit trail |
| POST | `/api/paybacks` | Record a new payback transaction |

> All endpoints except auth require `Authorization: Bearer <token>` header.

---

## 🏢 ECM Concepts

This project demonstrates core **Enterprise Content Management (ECM)** principles used in platforms like **OnBase by Hyland**:

| ECM Concept | Implementation |
|-------------|----------------|
| **Document Capture** | Structured form-based data entry with field validation |
| **Metadata Management** | District → Taluk → Village hierarchy for standardized location tagging |
| **Secure Access Control** | JWT auth — each owner accesses only their own records |
| **Workflow Automation** | Auto status progression: Pending → Partial → Paid |
| **Immutable Audit Trail** | Payback model snapshots donor, amount, date — permanently |
| **Document Output** | jsPDF generates financial reports and payback audit documents |
| **Search & Retrieval** | Real-time filtering across 200+ Tamil Nadu place records |
| **Digital Transformation** | Replaces handwritten village ledgers with auditable digital records |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account *(free tier works)*

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/village-finance.git
cd village-finance
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Add your MONGO_URI and JWT_SECRET to .env
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open in browser
```
Frontend  →  http://localhost:5173
Backend   →  http://localhost:5000
```

---

## 🌱 Environment Variables

Create a `.env` file inside `/backend`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key_here
```

> ⚠️ Never commit `.env` to GitHub. It is already excluded via `.gitignore`.

---

## 👤 Author

**Iyyappan V**
BE Computer Science and Engineering · Chennai Institute of Technology · CGPA: 9.06

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com)
[![Email](https://img.shields.io/badge/Email-iyyappanv.cse2023@citchennai.net-D14836?style=flat&logo=gmail&logoColor=white)](mailto:iyyappanv.cse2023@citchennai.net)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
