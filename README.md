# 🐼 Pandat_Pay - Full-Stack Production Fintech Application

[![Docker Compose](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.3-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in-GitHub_Codespaces-181717?style=for-the-badge&logo=github&logoColor=white)](https://codespaces.new/SagarSharma131006/Pandat_Pay)

**Pandat_Pay** is a production-grade full-stack fintech payment application built with modern architecture. It features a high-performance React + Vite frontend, a robust Spring Boot 3 Java backend, and MongoDB database storage, fully containerized and connected via a custom Docker bridge network (`aurapay`).

---

## 🏗️ Architecture & Network Design

All application services run inside Docker containers attached to a single custom bridge network named **`aurapay`**.

```mermaid
graph TD
    Client[Browser / User] -->|HTTP :3000| Frontend[pandatpay-frontend Container / React + Nginx]
    Client -->|HTTP :8082| Backend[pandatpay-backend Container / Spring Boot 3]
    Frontend -->|Docker Network aurapay| Backend
    Backend -->|MongoDB Protocol :27017| Database[(pandatpay-mongo Container / MongoDB - aurapaydb)]

    subgraph Custom Docker Network: aurapay
        Frontend
        Backend
        Database
    end
```

---

## 🛠️ Tech Stack & Service Matrix

| Service | Container Name | Technology / Stack | Port Mapping | Internal Network Host |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | `pandatpay-frontend` | React 18, Vite, Lucide Icons, Axios, Nginx Alpine | `3000:3000` | `frontend` |
| **Backend** | `pandatpay-backend` | Java 17, Spring Boot 3.2.3, Spring Data MongoDB, Lombok | `8082:8082` | `backend` |
| **Database** | `pandatpay-mongo` | MongoDB 7.0 Community Edition | `27017:27017` | `mongo` |

* **Database Name**: `aurapaydb`
* **Docker Network Name**: `aurapay` (bridge driver)

---

## 🚀 Quick Start (1-Command Run)

### Option A: Run Directly in Browser via GitHub Codespaces
Click **[Open in GitHub Codespaces](https://codespaces.new/SagarSharma131006/Pandat_Pay)**, then run `docker compose up --build` in the terminal and open forwarded port **3000**.

### Option B: Run Locally with Docker Compose
Ensure Docker Desktop and Docker Compose are installed on your machine.

### 1. Clone & Start the Full Stack

```bash
git clone https://github.com/SagarSharma131006/Pandat_Pay.git
cd Pandat_Pay
docker compose up --build
```

Docker will automatically:
1. Create the custom bridge network **`aurapay`**.
2. Provision a persistent MongoDB container listening on port `27017`.
3. Compile the Spring Boot backend JAR and launch the container on port `8082`.
4. Build the React frontend production bundle and serve via Nginx on port `3000`.

### 2. Clickable Application & API URLs

Once `docker compose up --build` is running, click any link below to open it directly:

| Service / Endpoint | Clickable URL | Purpose |
| :--- | :--- | :--- |
| 🌐 **Pandat_Pay Web App (Frontend UI)** | [http://localhost:3000](http://localhost:3000) | Main React + Nginx fintech dashboard |
| ⚡ **Backend Health Check** | [http://localhost:8082/api/health](http://localhost:8082/api/health) | Live Spring Boot + MongoDB status JSON |
| 💳 **Payments REST API** | [http://localhost:8082/api/payments](http://localhost:8082/api/payments) | List all persisted payment records |
| 🔗 **Frontend Proxied Health API** | [http://localhost:3000/api/health](http://localhost:3000/api/health) | Nginx `/api/` -> `backend:8082` route test |
| 🗄️ **MongoDB Connection URI** | `mongodb://localhost:27017/aurapaydb` | Persistent database (`pandatpay_mongo_data`) |
| 📦 **GitHub Repository** | [https://github.com/SagarSharma131006/Pandat_Pay](https://github.com/SagarSharma131006/Pandat_Pay) | Source code & Docker orchestration |

---

## 📡 REST API Documentation

### 1. Health Status Check
* **Endpoint**: `GET /api/health`
* **Description**: Returns backend & MongoDB cluster connectivity status.
* **Sample Response**:
```json
{
  "status": "UP",
  "service": "Pandat_Pay Payment Service",
  "timestamp": "2026-08-05T13:50:00Z",
  "databaseStatus": "UP"
}
```

### 2. List All Payments
* **Endpoint**: `GET /api/payments`
* **Description**: Retrieves all payment records sorted by creation timestamp descending.

### 3. Get Payment by ID
* **Endpoint**: `GET /api/payments/{id}`
* **Description**: Retrieves detailed document record for the specified MongoDB payment ID.

### 4. Initiate New Payment
* **Endpoint**: `POST /api/payments/initiate`
* **Description**: Creates a new payment record initialized with status `PENDING`.
* **Request Body**:
```json
{
  "email": "customer@company.com",
  "amount": 499.99,
  "currency": "USD",
  "description": "Enterprise API License Subscription"
}
```

### 5. Process Payment State
* **Endpoint**: `POST /api/payments/{id}/process?success=true`
* **Query Parameter**: `success` (`boolean`, default: `true`)
* **Behavior**: Transitions a `PENDING` payment to either `SUCCESS` or `FAILED`.

### 6. Execute Refund
* **Endpoint**: `POST /api/payments/{id}/refund`
* **Behavior**: Transitions a `SUCCESS` payment to state `REFUNDED`.

---

## 💻 Local Native Development (Optional)

If you wish to run services locally outside Docker:

### Prerequisites
* Java 17+ installed & configured (`java -version`)
* Node.js 18+ and npm installed
* Local MongoDB instance running on port 27017

### Backend Setup
```bash
cd backend
mvn spring-boot:run
```
Backend will start at `http://localhost:8082`.

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend development server will open at `http://localhost:3000`.

---

## 📂 Project Structure

```
Pandat_Pay/
├── docker-compose.yml          # Complete stack compose configuration
├── .dockerignore               # Optimized Docker build context filter
├── README.md                   # Application documentation
├── backend/
│   ├── Dockerfile              # Multi-stage Maven + Java 17 image
│   ├── pom.xml                 # Spring Boot dependencies & plugins
│   └── src/
│       ├── main/
│       │   ├── java/com/pandatpay/
│       │   │   ├── PandatPayApplication.java
│       │   │   ├── config/      # CORS configuration
│       │   │   ├── controller/  # Health & Payment REST Controllers
│       │   │   ├── dto/         # Request & Response DTOs
│       │   │   ├── exception/   # Global exception handling & advice
│       │   │   ├── model/       # Payment document & PaymentStatus enum
│       │   │   ├── repository/  # Spring Data Mongo repository
│       │   │   └── service/     # Business logic & implementation
│       │   └── resources/
│       │       └── application.properties
├── frontend/
│   ├── Dockerfile              # Multi-stage Node + Nginx image
│   ├── nginx.conf              # Reverse proxy & static serving config
│   ├── package.json            # React + Vite dependencies
│   ├── vite.config.js          # Dev server & API proxy config
│   ├── index.html              # Modern HTML5 container & Google Fonts
│   └── src/
│       ├── main.jsx            # React root mount point
│       ├── index.css           # Vanilla CSS Design System & Tokens
│       ├── App.css             # Component layout & responsiveness
│       ├── App.jsx             # Main application state orchestration
│       ├── api/api.js          # Axios API client wrapper
│       └── components/         # Modular UI components
│           ├── Navbar.jsx
│           ├── WelcomeOnboarding.jsx
│           ├── Dashboard.jsx
│           ├── WalletCard.jsx
│           ├── SendPaymentModal.jsx
│           ├── PaymentDetailsModal.jsx
│           └── ToastNotification.jsx
```

---

## 🧪 Verification & Operational Flow

1. Open `http://localhost:3000`.
2. Click **Initiate Payment** to create a test payment record (e.g. `$250.00 USD` to `user@test.com`).
3. Select the created transaction in the table to open details.
4. Click **Process Success** to transition state from `PENDING` to `SUCCESS`.
5. Observe metrics auto-updating with total volume aggregation and success rate.
6. Test **Execute Refund** to return funds and view status update to `REFUNDED`.

---

## 🛡️ License

Built with ❤️ for production fintech standards.
