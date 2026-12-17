# Java Full-Stack Upwork Marketplace (College Mini-Project)

## 1. Project Overview
This repository implements an **Upwork-inspired Freelance Marketplace** designed with Upwork's signature **Air design system** (high-trust green palette `#14A800`, dual-audience toggle between Clients and Freelancers, AI project scoping, and structured milestone contracts).

## 2. Technology Stack (Exact Specification)
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite
- **Backend**: Java 21, Spring Boot 3.2, Spring Web, Spring Data JPA / Hibernate, Spring Security, Jakarta Bean Validation
- **Database**: MySQL 8.0 / MySQL Workbench
- **Build Tool**: Maven (`pom.xml`)

## 3. Architecture & Package Structure
```text
backend/
└── src/main/java/com/college/marketplace/
    ├── config/           # Security & CORS configuration
    ├── controller/       # REST Controllers (Auth, Freelancer, Job, Review)
    ├── dto/              # Data Transfer Objects
    ├── entity/           # JPA Entities (User, FreelancerProfile, Job, Proposal, Review)
    ├── repository/       # Spring Data JPA Repositories
    ├── service/          # Business logic services
    └── MarketplaceApplication.java
```

## 4. Local Execution Instructions
### Prerequisites
- JDK 21 installed (`java -version`)
- Maven 3.9+ (`mvn -version`)
- MySQL 8.0 running on `localhost:3306`
- Node.js LTS (v20+ or v22+)

### Step 1: Set up MySQL Database
In MySQL Workbench or CLI:
```sql
CREATE DATABASE college_project;
```

### Step 2: Configure Environment Variables
Set your MySQL root password:
```bash
export DB_PASSWORD="your_mysql_password"
```

### Step 3: Run the Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
The Spring Boot REST API will start on `http://localhost:8080`.

### Step 4: Run the React Frontend
In a new terminal window:
```bash
npm install
npm run dev
```
The React frontend starts on `http://localhost:3000` (or `http://localhost:5173`).
