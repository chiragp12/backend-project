# CRUD Application – Full Stack Project

A full-stack CRUD (Create, Read, Update, Delete) web application built with a **Node.js + Express backend**, **MySQL database**, and a **frontend using Bulma CSS and jQuery**.
This project demonstrates complete data management flow with clean UI, REST APIs, and structured backend architecture.

---

## 🚀 Features

### 🔧 Backend

* RESTful API architecture
* CRUD operations (Create, Read, Update, Delete)
* MySQL database integration
* JWT Authentication
* Password hashing using bcrypt
* Input validation
* Error handling middleware
* Environment-based configuration
* Modular MVC structure

### 🎨 Frontend

* Bulma CSS framework
* jQuery for DOM manipulation
* AJAX API integration
* Responsive UI
* Dynamic tables
* Modal-based forms
* Client-side validation

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js
* MySQL
* JWT
* bcrypt
* dotenv

### Frontend

* Bulma CSS
* jQuery
* HTML5
* CSS3
* JavaScript

---

## 📁 Project Structure

```
backend-project/
│
├── config/
│   └── db.js
├── controllers/
├── routes/
├── services/
├── middlewares/
├── models/
├── public/
│   ├── css/
│   ├── js/
│   └── pages/
├── views/
├── .env
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/chiragp12/backend-project.git
cd backend-project
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup environment variables

Create `.env` file:

```env
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=crud_app
JWT_SECRET=your_secret_key
```

### 4️⃣ Start server

```bash
npm run dev
```

---

## 📡 API Endpoints

```
POST   /api/users        -> Create user
GET    /api/users        -> Get all users
GET    /api/users/:id    -> Get single user
PUT    /api/users/:id    -> Update user
DELETE /api/users/:id    -> Delete user
```

---

## 🖥 Frontend Flow

* Bulma for layout and styling
* jQuery for:

  * API calls
  * DOM updates
  * Event handling
  * Form submission
  * Modal handling

---

## 🔐 Authentication Flow

1. User login
2. Server verifies credentials
3. JWT token generated
4. Token stored in localStorage
5. Token sent with API requests
6. Middleware validates token

---

## 📌 Best Practices Used

* MVC architecture
* Separation of concerns
* Secure authentication
* Clean API structure
* Environment configs
* Modular code
* Reusable components

---

## 📦 Future Enhancements

* Role-based access control
* Admin dashboard
* Pagination
* Search & filtering
* File upload
* Email verification
* OTP login
* API rate limiting
* Swagger API docs
* Docker support

---

## 👨‍💻 Developer

**Chirag Patel**
Backend Developer | Full Stack Learner
GitHub: [https://github.com/chiragp12](https://github.com/chiragp12)

---

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you like this project, don't forget to star the repository!
