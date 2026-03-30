# Recipe Management System 🍳 (Node.js & MongoDB)

A powerful RESTful API designed for managing recipes, built with **Node.js**, **Express**, and **MongoDB**. The application features secure authentication and role-based access control to ensure only authorized users can modify the database.

## 🌟 Key Features

* **Full CRUD Operations:** Create, Read, Update, and Delete recipes stored in a MongoDB database.
* **User Authentication & Authorization:** * Secure Register/Login system.
    * **Admin Role:** Specialized middleware to verify admin privileges for sensitive actions (like deleting recipes).
* **Database Schemas:** Structured data models for Recipes and Users using **Mongoose**.
* **Advanced Filtering:** Query recipes by ingredients, preparation time, or category directly from MongoDB.
* **RESTful Architecture:** Clear separation of routes, controllers, and data models.

## 🛠️ Technical Stack

* **Backend:** Node.js, Express.js.
* **Database:** MongoDB (Atlas / Local).
* **ODM:** Mongoose (Object Data Modeling).
* **Security:** JWT (JSON Web Tokens) for session management & Password Hashing (Bcrypt).
* **Testing:** Postman for API endpoint validation.

## 🗄️ Database Models (Mongoose)

### **Recipe Schema:**
* `title`: String (Required)
* `ingredients`: Array of Strings
* `instructions`: String
* `prepTime`: Number
* `category`: String
* `createdBy`: Reference to User ID
* `isAdminOnly`: Boolean

## 🔑 Admin Logic
The system uses a custom middleware to protect routes. Only users with the `role: 'admin'` in their MongoDB document can perform administrative tasks.

```javascript
// Middleware to verify Admin status
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: "Forbidden: Admin access required" });
  }
};