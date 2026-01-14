📦 Product Stock Tracker – Backend
Overview

This backend service powers the Product Stock Tracker application.
It provides REST APIs to manage products and record stock movements using a transaction-based inventory model.

Instead of storing stock directly on products, all inventory changes are recorded as immutable stock transactions (IN / OUT).
The current stock level is always derived from transaction history, ensuring correctness and auditability.

Tech Stack

Node.js

Express.js

MongoDB (Atlas)

Mongoose

express-validator

dotenv

Core Concepts
Product

A product represents an item that can hold stock.

SKU (unique, immutable identifier)

Name

Unit price

Stock Transaction

Each stock change is stored as a transaction.

Product reference

Type: IN (add stock) or OUT (remove stock)

Quantity

Stock Calculation Logic
Current Stock = SUM(all IN quantities) - SUM(all OUT quantities)


Stock is never stored directly on the product document.

API Endpoints
Product APIs
Method	Endpoint	Description
POST	/api/products	Create a product
GET	/api/products	Get all products
PUT	/api/products/:id	Update product (name & price only)
DELETE	/api/products/:id	Delete product
Stock APIs
Method	Endpoint	Description
POST	/api/stocks	Record stock transaction (IN / OUT)
GET	/api/stocks/levels	Get current stock per product
Standard API Response Format
Success Response
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}

Error Response
{
  "success": false,
  "message": "Error description"
}


This consistent response structure allows the frontend to handle messages reliably.

Validations & Error Handling

SKU uniqueness enforced

Required field validation using express-validator

Centralized error handling middleware

Meaningful error messages returned to frontend

Environment Variables

Create a .env file in the backend root directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Available Scripts
npm run dev     # Start server with nodemon
npm run start   # Start server normally

Local Setup
git clone <backend-repo-url>
cd backend
npm install
npm run dev


Server runs at:

http://localhost:5000