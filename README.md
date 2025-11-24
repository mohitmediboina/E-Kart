# E-Kart

E-Kart is a simple full-stack e-commerce demo application built with a Node.js/Express backend, MongoDB for data storage, and a Vite + React frontend. The app demonstrates product listing, basic search/filtering, and a small seed dataset to populate the database.

**Demo**
<img width="1897" height="1020" alt="image" src="https://github.com/user-attachments/assets/573001bc-cc33-4396-ac74-af2fa205c6ad" />
<img width="1902" height="1027" alt="image" src="https://github.com/user-attachments/assets/aad5dbc9-a317-4b12-b4ca-e509359a2a7b" />
<img width="1864" height="957" alt="image" src="https://github.com/user-attachments/assets/440b4a0b-2c77-4286-af38-390184294f7d" />
<img width="1897" height="960" alt="image" src="https://github.com/user-attachments/assets/d7d78161-1172-4687-b762-8a13c145c5bb" />
<img width="1888" height="1029" alt="image" src="https://github.com/user-attachments/assets/827349f6-b4ac-468f-b343-8c8077ca9bda" />
<img width="1068" height="891" alt="image" src="https://github.com/user-attachments/assets/c6c5142b-6c2c-490f-86d3-ff43c61bf3d2" />
<img width="1071" height="895" alt="image" src="https://github.com/user-attachments/assets/71c45ede-4704-425f-acc4-7ed48dbc43b0" />



Uploading Demo1_E-Kart.mp4…


Uploading Demo2_E-kart.mp4…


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

