# Personal Finance Tracker

A **responsive full-stack finance management web application** built with **Next.js (frontend)** and **Express + MongoDB (backend)**.
It allows users to **register, log in, and manage personal finances** — track income, expenses, and view balance in one dashboard.

---

## Features

* **User Authentication** — Secure JWT-based login and registration
* **Transaction Management** — Add, view, and delete income or expenses
* **Dynamic Dashboard** — Real-time updates on your transactions and balance
* **Responsive Design** — Optimized for desktop, tablet, and mobile
* **Full Backend Integration** — Connects directly to your Express API

---

## Tech Stack

### Frontend

* [Next.js 15](https://nextjs.org/)
* [TypeScript](https://www.typescriptlang.org/)
* [Tailwind CSS](https://tailwindcss.com/)

### Backend

* [Express.js](https://expressjs.com/)
* [MongoDB](https://www.mongodb.com/)
* [JWT Authentication](https://jwt.io/)

---

## Project Structure

```
personal_finance_tracker/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── categories/         # Categories page
│   ├── dashboard/          # Authenticated user dashboard
|   ├── register/           # Register page
│   ├── settings/           # Settings page
│   └── transaction/        # Transaction page
├── components/             # Reusable UI components
├── context/                # Context providers (Theme, Auth, etc.)
├── lib/                    # Utility functions and helpers
└── README.md
```

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone
cd personal_finance_tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.example` file in the root directory and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### 4. Run the Frontend

```bash
npm run dev
```

Visit the app at [http://localhost:3000](http://localhost:3000)

---

## Backend Endpoints

Ensure your backend server is running on **[http://localhost:8000](http://localhost:8000)**

| Endpoint                          | Method   | Description                       |
| --------------------------------- | -------- | --------------------------------- |
| `/api/v1/auth/register`           | `POST`   | Register a new user               |
| `/api/v1/auth/login`              | `POST`   | Log in an existing user           |
| `/api/v1/auth/balance`            | `GET`    | Get user balance (requires token) |
| `/api/v1/user/transaction`        | `POST`   | Create a transaction              |
| `/api/v1/user/transaction/:id`    | `GET`    | Get a single transaction          |
| `/api/v1/user/transaction/:id`    | `PATCH`  | Update a transaction              |
| `/api/v1/user/transaction/:id`    | `DELETE` | Delete a transaction              |
| `/api/v1/categories/new/category` | `POST`   | Create new category               |
| `/api/v1/categories/category/:id` | `PATCH`  | Update category                   |
| `/api/v1/categories/category/:id` | `DELETE` | Delete category                   |

---

# License

This project is open-source under the MIT License.