# 🚀 Event Registration System API

![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Framework-black?logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Active-success)
![REST API](https://img.shields.io/badge/API-RESTful-orange)

---

## 📌 Overview

The **Event Registration System API** is a backend RESTful service built using **Node.js, Express.js, and PostgreSQL**.  
It provides a structured system for managing users, events, and event registrations with full relational database support.

This project demonstrates **CRUD operations, relational database design, and REST API architecture**.

---

## ⚙️ Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** PostgreSQL  
- **Driver:** node-postgres (pg)  
- **Environment Management:** dotenv  
- **Middleware:** CORS, Express JSON  

---

## ✨ Core Features

- 👤 User management (create & retrieve users)
- 🎉 Event management (create & view events)
- 🧾 Event registration system
- 📋 View user-specific registrations
- ❌ Cancel registrations
- 🔗 Relational database structure (users ↔ events ↔ registrations)
- ⚡ Clean RESTful API design

---

## 📁 Project Architecture


src/
│
├── db/
│ └── pool.js # PostgreSQL connection pool
│
├── models/
│ ├── user.model.js # User database queries
│ ├── event.model.js # Event database queries
│ └── registration.model.js # Registration logic
│
├── controllers/
│ ├── user.controller.js
│ ├── event.controller.js
│ └── registration.controller.js
│
├── routes/
│ ├── user.routes.js
│ ├── event.routes.js
│ └── registration.routes.js
│
├── app.js # Express app setup
└── server.js # Server entry point


---

## 🛠️ Installation & Setup

### 1. Clone repository
bash id="pro2"
git clone https://github.com/YOUR_USERNAME/event-registration-system.git
cd event-registration-system
2. Install dependencies
npm install
3. Configure environment variables

Create a .env file:

PORT=5000

DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=event_db
DB_PORT=5432
4. Create PostgreSQL database
CREATE DATABASE event_db;
Tables
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL
);

CREATE TABLE registrations (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'registered'
);
5. Run the server
node src/server.js

Server runs at:

http://localhost:5000
📡 API Endpoints
👤 Users
Method	Endpoint	Description
POST	/users	Create a user
GET	/users	Get all users
🎉 Events
Method	Endpoint	Description
POST	/events	Create event
GET	/events	Get all events
GET	/events/:id	Get event by ID
🧾 Registrations
Method	Endpoint	Description
POST	/registrations	Register user to event
GET	/registrations/user/:user_id	Get user registrations
PUT	/registrations/cancel/:id	Cancel registration
