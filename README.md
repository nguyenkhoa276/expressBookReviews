# Express Book Reviews Application

A server-side RESTful API for an online book review platform built with **Node.js** and **Express**. This project implements session-based and JWT authentication, CRUD operations for book reviews, and asynchronous request handling using **Promises** and **Async/Await** with **Axios**.

## Features

- **Public Book Catalog:**
  - Retrieve the complete list of available books.
  - Search and filter books by **ISBN**, **Author**, or **Title**.
  - View existing reviews for any book by ISBN.
- **User Authentication & Authorization:**
  - Register a new user account with username validation.
  - Log in securely using **JSON Web Tokens (JWT)** stored in Express sessions.
- **Authenticated Review Management:**
  - Add or update personal reviews for specific books.
  - Delete personal reviews posted by the logged-in user.
- **Asynchronous Operations:**
  - Refactored public book retrieval endpoints and client helpers using `Promise` callbacks and `async/await` with `axios`.

## Tech Stack

- **Runtime:** Node.js
- **Web Framework:** Express.js
- **Authentication:** `jsonwebtoken` (JWT) & `express-session`
- **HTTP Client:** Axios

## Project Structure

```text
expressBookReviews/
└── final_project/
    ├── index.js                 # Entry point, Express setup & JWT session middleware
    ├── package.json             # Project metadata and dependencies
    └── router/
        ├── booksdb.js           # In-memory book catalog database
        ├── general.js           # Public routes (book lookup, registration, Axios async/Promise)
        └── auth_users.js        # Authenticated routes (login, add/edit/delete reviews)
