<div align="center">

  <a href="https://github.com/Abir2K4Coder/expense-tracker-api">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=28&pause=1000&color=2563EB&center=true&vCenter=true&width=650&lines=Expense+%26+Budget+Tracker+API;Spring+Boot+%2B+MySQL+Backend;Real-Time+Monthly+Analytics" alt="Typing SVG" />
  </a>

  <p align="center">
    A full-stack personal expense and monthly budget tracking application built with <strong>Java</strong>, <strong>Spring Boot</strong>, <strong>Spring Data JPA</strong>, and <strong>MySQL</strong>, paired with an interactive web dashboard.
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Java-25%2B-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java" />
    <img src="https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot" />
    <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/REST_API-JSON-02569B?style=for-the-badge&logo=fastapi&logoColor=white" alt="REST API" />
    <img src="https://img.shields.io/badge/Frontend-HTML%2FCSS%2FJS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>

</div>

---

## Dashboard Preview

| Initial State (Empty Dashboard) | Active Tracking (With Expenses & Budgets) |
| :---: | :---: |
| <img src="screenshots/before_value.png" alt="Before Adding Value" width="100%" /> | <img src="screenshots/adding_value.png" alt="After Adding Value" width="100%" /> |

---

## Key Features

- **Category & Budget Control:** Create custom spending categories with monthly budget thresholds.
- **Expense Management:** Add, update, filter, and delete daily transactions with timestamps and notes.
- **Live Budget Analytics:** Custom JPQL aggregation queries calculate total spend, remaining balance, and category-wise progress bars in real time.
- **Date & Category Filtering:** Quickly filter expenses by specific categories or custom date ranges.
- **Global Exception Handling:** Centralized `@RestControllerAdvice` returns structured JSON error responses for invalid inputs and duplicate records.

---

## System Architecture

```text
┌─────────────────────┐      Fetch API (JSON)      ┌──────────────────────────┐
│   Web Dashboard UI  │ ◄────────────────────────► │   Spring Boot REST API   │
│  (HTML / CSS / JS)  │                            │ (Controller -> Service)  │
└─────────────────────┘                            └────────────┬─────────────┘
                                                                │
                                                        Spring Data JPA
                                                         & Custom JPQL
                                                                │
                                                                ▼
                                                   ┌──────────────────────────┐
                                                   │     MySQL Database       │
                                                   │  (Category & Expense)    │
                                                   └──────────────────────────┘
```

---

## API Reference

### Categories (`/api/categories`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/categories` | Retrieve all categories |
| `GET` | `/api/categories/{id}` | Retrieve a single category by ID |
| `POST` | `/api/categories` | Create a new category with a monthly budget |
| `PUT` | `/api/categories/{id}` | Update category name or budget |
| `DELETE` | `/api/categories/{id}` | Delete a category |

### Expenses & Analytics (`/api/expenses`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/expenses` | Get all expenses sorted by latest date |
| `POST` | `/api/expenses?categoryId={id}` | Record a new expense under a category |
| `PUT` | `/api/expenses/{id}?categoryId={id}` | Update an existing expense |
| `DELETE` | `/api/expenses/{id}` | Delete an expense |
| `GET` | `/api/expenses/category/{categoryId}` | Filter expenses by category |
| `GET` | `/api/expenses/filter?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` | Filter expenses within a date range |
| `GET` | `/api/expenses/summary?month=11&year=2026` | Get monthly spend & category-wise budget breakdown |

---

## Local Setup & Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/Abir2K4Coder/expense-tracker-api.git](https://github.com/Abir2K4Coder/expense-tracker-api.git)
   cd expense-tracker-api
   ```

2. **Create the MySQL Database**
   ```sql
   CREATE DATABASE expense_tracker_db;
   ```

3. **Configure Database Credentials**
   Open `src/main/resources/application.properties` and update your MySQL username and password:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker_db?createDatabaseIfNotExist=true
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

4. **Run the Application**
   ```bash
   ./mvnw spring-boot:run
   ```

5. **Open the Dashboard**
   Visit **`http://localhost:8080`** in your browser.

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=2563EB&height=90&section=footer" width="100%" />
</div>
