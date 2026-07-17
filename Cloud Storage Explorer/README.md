# ☁️ Cloud Storage Explorer

A production-ready, full-stack cloud file management application built with **React**, **Node.js**, **MongoDB**, and **Amazon S3**.

![Cloud Storage Explorer](https://via.placeholder.com/1200x600/1a1a2e/8b5cf6?text=Cloud+Storage+Explorer)

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, logout with secure token-based auth
- ☁️ **AWS S3 Storage** — Upload files directly to Amazon S3
- 📁 **File Management** — Upload, preview, download, and delete files
- 🖼️ **File Preview** — In-browser preview for images and PDFs
- 🔍 **Search & Filter** — Instant search by name, filter by type (image, PDF, video, etc.)
- 📊 **Sort Options** — Sort by newest, oldest, size, or name
- 🗂️ **Grid & Table View** — Toggle between card grid and table list
- 📤 **Drag & Drop Upload** — Multi-file drag and drop with progress bar
- 📈 **Dashboard Stats** — Total files, storage used, file type breakdown
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- 🌙 **Dark Mode UI** — Glassmorphism design with gradient accents

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Cloud Storage | Amazon S3 (AWS SDK v3) |
| Auth | JWT + bcryptjs |
| HTTP Client | Axios |
| UI | React Icons, React Hot Toast |

---

## 📁 Folder Structure

```
cloud-storage-explorer/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # React Context (Auth)
│   │   ├── hooks/              # Custom hooks
│   │   ├── layouts/            # Page layouts
│   │   ├── pages/              # Route pages
│   │   ├── services/           # API service functions
│   │   └── utils/              # Helper utilities
│   ├── index.html
│   └── vite.config.js
│
├── server/                     # Node.js backend
│   ├── config/                 # DB and S3 config
│   ├── controllers/            # Route controllers
│   ├── middleware/             # Auth, upload, error handlers
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express routes
│   ├── utils/                  # S3 and token utilities
│   └── server.js
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- AWS account with S3 bucket

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/cloud-storage-explorer.git
cd cloud-storage-explorer
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## ⚙️ Environment Variables

### Server (`server/.env`)
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/cloud-storage-explorer
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
JWT_EXPIRE=7d
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your-s3-bucket-name
CLIENT_URL=http://localhost:5173
```

### Client (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## ☁️ AWS S3 Setup

1. **Create an S3 Bucket**
   - Go to AWS Console → S3 → Create bucket
   - Choose a unique bucket name and region
   - Uncheck "Block all public access" (for direct URL access) OR keep blocked (use presigned URLs — recommended)

2. **Configure CORS on the bucket**
   ```json
   [
     {
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
       "AllowedOrigins": ["http://localhost:5173", "https://yourdomain.com"],
       "ExposeHeaders": []
     }
   ]
   ```

3. **Create IAM User**
   - Go to IAM → Users → Create user
   - Attach policy: `AmazonS3FullAccess` (or a custom scoped policy)
   - Generate Access Key ID and Secret Access Key
   - Add them to your `server/.env`

---

## 🍃 MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster (M0)
3. Create a database user with read/write access
4. Whitelist your IP (or use `0.0.0.0/0` for development)
5. Get the connection string and add to `MONGODB_URI` in `server/.env`

---

## ▶️ Running the Application

### Start Backend
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend
```bash
cd client
npm run dev
# App runs on http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/profile` | Get current user | ✅ |
| POST | `/api/auth/logout` | Logout user | ✅ |
| POST | `/api/files` | Upload files | ✅ |
| GET | `/api/files` | Get all user files | ✅ |
| GET | `/api/files/stats` | Get dashboard stats | ✅ |
| GET | `/api/files/:id` | Get single file + presigned URL | ✅ |
| GET | `/api/files/download/:id` | Get download URL | ✅ |
| DELETE | `/api/files/:id` | Delete file from S3 + DB | ✅ |

---

## 🧪 Testing

1. Register a new account at `http://localhost:5173/register`
2. Login and navigate to the Dashboard
3. Upload files via the Upload page (drag & drop or browse)
4. View files in My Files — switch between Grid and Table view
5. Search and filter files by type
6. Click the eye icon to preview images/PDFs
7. Download or delete files

---

## 🚢 Deployment

### Backend → Render

1. Push code to GitHub
2. Go to [Render](https://render.com) → New Web Service
3. Connect your GitHub repo, set root directory to `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add all environment variables from `server/.env`

### Frontend → Vercel

1. Go to [Vercel](https://vercel.com) → New Project
2. Import your GitHub repo, set root directory to `client`
3. Framework preset: Vite
4. Add environment variable: `VITE_API_URL=https://your-render-backend.onrender.com/api`
5. Deploy

---

## 🔮 Future Enhancements

- [ ] File sharing with public/private links
- [ ] Folder organization
- [ ] File versioning
- [ ] Bulk download as ZIP
- [ ] Storage quota per user
- [ ] Email verification
- [ ] OAuth (Google, GitHub)
- [ ] File compression before upload
- [ ] Admin dashboard

---

## 👨‍💻 Author

Built as a B.Tech Computer Science Mini Project demonstrating full-stack development with cloud integration.

---

## 📄 License

MIT License
