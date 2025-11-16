# Designer Costume - Full-Stack MERN E-Commerce Application

This is a complete MERN (MongoDB, Express, React, Node.js) e-commerce application. The project is split into two separate applications:

1.  **`backend`**: A Node.js/Express API responsible *only* for receiving and storing customer orders in MongoDB.
2.  **`frontend`**: A React (with Redux and MUI) client-side application that handles all product browsing, cart management, and user interaction.

**Key Feature:** The frontend manages all product data locally (in `frontend/src/data/products.js`), and the backend's sole purpose is to process the checkout.

---

## ⚠️ Prerequisites

Before you begin, you must have the following installed:

1.  **Node.js & npm**: [Download Node.js](https://nodejs.org/)
2.  **MongoDB**: You need a running MongoDB instance. This can be:
    * **Local**: [Install MongoDB Community Server](https://www.mongodb.com/try/download/community)
    * **Cloud (Recommended)**: A free cluster from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)

---

## 🚀 How to Run (Two-Terminal Setup)

You must run both the backend and frontend servers simultaneously in two separate terminals.

### **Terminal 1: Run the Backend API**

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install all required npm packages:
    ```bash
    npm install
    ```
3.  **Create your environment file:**
    Create a new file named `.env` in the `backend` directory. Copy and paste the following, replacing the `MONGO_URI` with your own MongoDB connection string.

    ```
    # Port for the backend server
    PORT=5000

    # Your MongoDB connection string
    # (Replace this with your local or Atlas string)
    MONGO_URI=mongodb://localhost:27017/designer-costume
    ```

4.  Start the backend server (in development mode):
    ```bash
    npm run dev
    ```

✅ The backend API should now be running on **`http://localhost:5000`** and connected to your database.

---

### **Terminal 2: Run the Frontend App**

1.  Open a **new** terminal window.
2.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
3.  Install all required npm packages:
    ```bash
    npm install
    ```
4.  Start the React development server:
    ```bash
    npm start
    ```

✅ The React app will automatically open in your browser, running on **`http://localhost:3000`**.

You can now browse the site, add items to your cart, and complete the checkout process. The `CheckoutPage` will successfully send the order to your running backend API.