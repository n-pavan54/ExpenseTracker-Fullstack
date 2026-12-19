# Expense Tracker – Full Stack Application

A full-stack Expense Tracker application built using **Java, Spring Boot, MySQL, and React**. This application allows users to manage their daily expenses through a user-friendly interface and REST APIs.

## 🚀 Technologies Used

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- React Router

## ✨ Features

- **Create Expense:** Add new expenses with relevant details.
- **View Expenses:** Retrieve and display all expenses.
- **Update Expense:** Modify existing expense details.
- **Delete Expense:** Remove unwanted expense records.
- **Expense Categories:** Organize expenses by category.
- **Payment Modes:** Track different payment methods.
- **Date Selection:** Select the date of each expense.

## 🏗️ Project Structure

```text
ExpenseTracker-Fullstack/
│
├── Backend/
│   └── expensetracker/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/
│       │   │   │   └── com/example/expensetracker/
│       │   │   │       ├── controller/
│       │   │   │       ├── model/
│       │   │   │       ├── repo/
│       │   │   │       └── service/
│       │   │   └── resources/
│       │   └── test/
│       └── pom.xml
│
├── Frontend/
│   └── my-app/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── App.jsx
│       │   ├── Home.jsx
│       │   └── Getdata.jsx
│       └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/n-pavan54/ExpenseTracker-Fullstack.git
```

### 2. Backend Setup

Open the backend project:

```bash
cd ExpenseTracker-Fullstack/Backend/expensetracker
```

Configure your MySQL database and credentials in:

`src/main/resources/application.properties`

Make sure your MySQL database exists and your credentials are configured locally.

Run the Spring Boot application on Windows:

```bash
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:9090`

### 3. Frontend Setup

Open another terminal:

```bash
cd ExpenseTracker-Fullstack/Frontend/my-app
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/expense/create` | Create an expense |
| GET | `/expense/getexpenses` | Get all expenses |
| GET | `/expense/getexpense/{expenseId}` | Get expense by ID |
| GET | `/expense/getexpense/cat/{category}` | Get expenses by category |
| PUT | `/expense/update/{expenseId}` | Update an expense |
| DELETE | `/expense/del/{expenseId}` | Delete an expense |

## 🔄 Application Workflow

1. User interacts with the React frontend.
2. Axios sends HTTP requests to the Spring Boot backend.
3. Spring Boot processes requests through REST controllers and service classes.
4. Spring Data JPA communicates with the MySQL database.
5. Backend returns responses in JSON format.
6. React displays the updated information.

## 👨‍💻 Developer

**Pavan Nerella**

B.Tech – Information Technology | 2026

GitHub: https://github.com/n-pavan54

---

*Built as a hands-on full-stack development project to practice Java backend development, REST APIs, database integration, and React frontend development.*
