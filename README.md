# E-Kart

E-Kart is a simple full-stack e-commerce demo application built with a Node.js/Express backend, MongoDB for data storage, and a Vite + React frontend. The app demonstrates product listing, basic search/filtering, and a small seed dataset to populate the database.

**Repository layout**
- `backend/` - Express API, database models, and seed script.
- `frontend/` - Vite + React UI, components, and pages.

---

## Features
- Product listing and cards
- Search and category filters
- Seed script to populate sample product data

---

## Prerequisites
- Node.js (v16+ recommended) and `npm`
  - Download: https://nodejs.org/
- MongoDB Community Server (local) or MongoDB Atlas
  - For local development, install MongoDB Community Server and optionally MongoDB Compass
- Git (optional) for cloning the repo


---

## Local MongoDB (Windows) quick setup
 Download and install MongoDB Community Server from the official site.

---

## Backend — Install & Run
1. Open a PowerShell terminal and navigate to the backend folder:

```powershell
cd "c:\Users\medib\OneDrive\Desktop\Projects\Ecommerce App\backend"
```

2. Install dependencies:

```powershell
npm install
```

3. Check installation is completed or not carefully.

4. (Optional) Seed the database with sample products. If this project includes `seed.js`, run:

```powershell
node seed.js
```

5. Start the backend server. Depending on `package.json` scripts you can use either:

```powershell
npm start
# or (for development)
npm run dev
# or directly
node index.js
```

Check the console to see which port the server is listening on and confirm API routes (e.g., `http://localhost:8000/api/products`).

---

## Frontend — Install & Run (Vite + React)
1. Open a new PowerShell terminal and navigate to the frontend folder:

```powershell
cd "c:\Users\medib\OneDrive\Desktop\Projects\Ecommerce App\frontend"
```

2. Install dependencies:

```powershell
npm install
```

3. Start the dev server (Vite):

```powershell
npm run dev
```

By default Vite prints a local address (e.g., `http://localhost:5173`) to open in your browser. If the frontend expects the backend API on a specific origin and CORS isn't configured, set up the backend CORS or adjust frontend config.


---

## Notes
- This README provides general instructions. The project may include specific scripts or configuration files in `backend/package.json` and `frontend/package.json`; check them for exact commands.
- For production deployment, use environment-specific configuration and secure your database credentials (do not commit `.env`).

---

