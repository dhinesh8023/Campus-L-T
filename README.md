# Campus Lost & Found 2.0

A production-ready university lost & found management platform built with **React.js (Vite + Tailwind CSS)**, **Node.js + Express**, **PostgreSQL**, **Cloudinary**, and **Socket.IO**.

## Repository Structure
```text
campus-lost-and-found-2.0/
├── client/                 # React.js + Vite + Tailwind CSS (Deploy to Vercel)
│   ├── vercel.json         # SPA routing rewrites
│   └── .env.example        # VITE_API_URL
├── server/                 # Node.js + Express + PostgreSQL (Deploy to Render)
│   ├── migrations/         # SQL schema & seed scripts
│   ├── src/
│   │   ├── config/         # db, env, cloudinary, socket, migrate, seedAdmin
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   └── .env.example
└── .gitignore
```

## Step-by-Step Deployment (VS Code + GitHub + Render + Vercel)

### 1. Push to GitHub
1. Open `campus-lost-and-found-2.0` in VS Code.
2. Verify `.gitignore` is present so `.env` and `node_modules/` are **never** pushed.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Campus Lost & Found 2.0"
   git branch -M main
   git remote add origin https://github.com/<your-username>/campus-lost-and-found-2.0.git
   git push -u origin main
   ```

### 2. Deploy PostgreSQL & Backend on Render
1. In Render, create a **PostgreSQL** database and copy its **Internal/External Database URL**.
2. Create a **New Web Service** connected to your GitHub repo:
   * **Root Directory:** `server`
   * **Build Command:** `npm install`
   * **Start Command:** `npm start`
3. Add Environment Variables in Render:
   * `NODE_ENV=production`
   * `DATABASE_URL=<your-render-postgres-url>`
   * `JWT_SECRET=<strong-random-64-char-secret>`
   * `CLIENT_ORIGIN=https://your-vercel-app.vercel.app`
   * `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   * `ADMIN_EMAIL=admin@campuslf.com`
   * `ADMIN_PASSWORD=<strong-production-password>`
4. Run migrations & seed admin once via Render Shell:
   ```bash
   npm run migrate && npm run seed:admin
   ```

### 3. Deploy Frontend on Vercel
1. In Vercel, import the same GitHub repository:
   * **Root Directory:** `client`
   * **Framework Preset:** Vite
2. Add Environment Variable:
   * `VITE_API_URL=https://your-render-backend.onrender.com/api`
3. Deploy!

## Production Testing Checklist
- [ ] `GET https://<render-url>/api/health` returns `200 OK`
- [ ] Student registration & login work on live Vercel URL
- [ ] Admin login (`ADMIN_EMAIL`) accesses `/admin/dashboard`
- [ ] Lost & Found item reporting + Cloudinary image upload work
- [ ] Claim submission & Admin approval update PostgreSQL and send Socket.IO notification
- [ ] Mobile & tablet responsive layouts verified
