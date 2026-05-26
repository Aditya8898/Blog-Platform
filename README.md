# Blog-Platform

A full-stack blog platform with AI-powered content generation. Built with React, Express, MongoDB, and Google Gemini AI.

## Features

- **Admin Dashboard** — Manage blogs, comments, and site analytics
- **Rich Text Editing** — Quill editor for writing blog posts
- **AI Content Generation** — Generate blog content using Groq AI (free, Llama 3 70B)
- **Image Upload** — Automatic image optimization via ImageKit CDN
- **Comment Moderation** — Approve or delete reader comments
- **Responsive Design** — Tailwind CSS, works on all screen sizes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, Tailwind CSS 4, Quill |
| Backend | Express 5, Mongoose 9 |
| Database | MongoDB |
| AI | Groq (Llama 3.3 70B) |
| File Storage | ImageKit |

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB connection string
- Groq API key (free: https://console.groq.com/keys)
- ImageKit account (free: https://imagekit.io)

### 1. Clone and install

```bash
git clone https://github.com/Aditya8898/Blog-Platform.git
cd Blog-Platform
```

**Server:**
```bash
cd server
npm install
```

**Client:**
```bash
cd client
npm install
```

### 2. Configure environment

**`server/.env`:**
```env
JWT_SECRET = "your-secret"
ADMIN_EMAIL = "admin@example.com"
ADMIN_PASSWORD = "your-password"
MONGODB_URI = "your-mongodb-uri"
IMAGEKIT_PUBLIC_KEY = "your-public-key"
IMAGEKIT_PRIVATE_KEY = "your-private-key"
IMAGEKIT_URL_ENDPOINT = "your-url-endpoint"
GROQ_API_KEY = "gsk_your-groq-api-key"
```

**`client/.env`:**
```env
VITE_BASE_URL = http://localhost:3000
```

### 3. Run

```bash
# Terminal 1 - Server
cd server
npm run server

# Terminal 2 - Client
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Login

Navigate to `/admin` and log in with the credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in your `.env`.

## API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/blog/all` | Get all published blogs |
| GET | `/api/blog/:id` | Get a single blog |
| POST | `/api/blog/add-comment` | Submit a comment |
| POST | `/api/blog/comments` | Get comments for a blog |

### Admin (JWT required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/login` | Admin login |
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/blogs` | All blogs (admin view) |
| GET | `/api/admin/comments` | All comments |
| POST | `/api/blog/add` | Create a blog |
| POST | `/api/blog/delete` | Delete a blog |
| POST | `/api/blog/toggle-publish` | Publish/unpublish |
| POST | `/api/admin/approve-comment` | Approve a comment |
| POST | `/api/admin/delete-comment` | Delete a comment |

### AI (JWT required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/generate` | Generate blog content with AI |

## Project Structure

```
Blog-Platform/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── context/         # React context (auth, axios, state)
│       ├── pages/           # Page components (Home, Blog, Admin)
│       └── assets/          # Images, icons, mock data
├── server/                  # Express backend
│   ├── controllers/         # Route handlers
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API route definitions
│   ├── middleware/           # Auth, file upload
│   └── config/              # DB, ImageKit setup
└── README.md
```

## Using AI Content Generation

1. Navigate to **Admin → Add Blog**
2. Enter a **Title** (and optional Subtitle)
3. Click **Generate with AI**
4. Review and edit the generated content in the Quill editor
5. Add a thumbnail image, select a category, and publish
