# American Family Club - Premium Heritage Club Website

> Est. 1876 - A Legacy of Excellence in Aleppo, Syria

## Project Overview

A world-class premium digital platform for American Family Club featuring:
- **Bilingual Support**: Full English/Arabic with RTL layout
- **Luxury Design**: Navy/Gold/White palette with glassmorphism effects
- **Modern Stack**: Next.js 16, Express, MongoDB, TypeScript
- **Admin CMS**: Custom-built panel for content management

## Tech Stack

### Frontend
- **Framework**: Next.js 16.0.1 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **State**: React Query + React Context
- **i18n**: next-intl (Arabic/English + RTL/LTR)

### Backend
- **Runtime**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Auth**: JWT with bcrypt
- **File Upload**: Multer + Cloudinary
- **API**: RESTful architecture

## Project Structure

```
American Family Club/
├── client/                 # Next.js frontend
│   ├── app/               # App Router pages
│   ├── components/        # React components
│   ├── lib/               # Utilities
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript definitions
│   └── messages/          # i18n translations
│
├── server/                # Express backend
│   └── src/
│       ├── config/        # Configuration files
│       ├── models/        # Mongoose models
│       ├── controllers/   # Route controllers
│       ├── routes/        # API routes
│       ├── middleware/    # Express middleware
│       ├── utils/         # Helper functions
│       └── scripts/       # Database seeds
│
└── CLAUDE.md             # Project specification
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Cloudinary account (for images)

### Installation

1. **Clone the repository**
```bash
cd "American Family Club"
```

2. **Install client dependencies**
```bash
cd client
npm install
```

3. **Install server dependencies**
```bash
cd ../server
npm install
```

4. **Set up environment variables**

Create `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

MONGODB_URI=mongodb://localhost:27017/afc

JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

5. **Seed the database** (creates default admin user)
```bash
cd server
npm run seed
```

Default admin credentials:
- Email: `admin@americanfamilyclub.sy`
- Password: `admin123`
- ⚠️ **IMPORTANT**: Change this password in production!

### Development

Run both client and server concurrently:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Client runs on: http://localhost:3000

## Features

### Public Pages
- **Home**: Hero section, features showcase, testimonials
- **Facilities**: Grid view with filters, detailed modals
- **Menu**: Digital menu with QR code download
- **Contact**: Form submission, location map

### Admin Panel
- **Dashboard**: Stats overview, recent submissions
- **Facilities Management**: CRUD operations, image uploads
- **Menu Management**: Categories and items management
- **Contact Submissions**: View and manage form submissions

## API Endpoints

### Facilities
- `GET /api/facilities` - List all facilities
- `GET /api/facilities/:id` - Get single facility
- `POST /api/facilities` - Create (admin)
- `PUT /api/facilities/:id` - Update (admin)
- `DELETE /api/facilities/:id` - Delete (admin)

### Menu
- `GET /api/menu/categories` - List categories
- `GET /api/menu/categories/:slug/items` - Get items by category
- `GET /api/menu/qr` - Generate QR code

### Auth
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact/submissions` - List submissions (admin)

## Design System

### Colors
- **Primary**: Deep Navy (`#1a2332`)
- **Accent**: Gold (`#d4af37`)
- **Background**: White/Off-White
- **Text**: Navy for light theme

### Typography
- **English Body**: Inter
- **English Headings**: Playfair Display
- **Arabic**: Cairo

### UI Patterns
- Glassmorphism effects on header
- Card-based layouts with shadows
- Smooth Framer Motion animations
- Consistent 8px grid spacing

## Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
```

### Backend (Railway/Render)
```bash
cd server
npm run build
npm start
```

## Scripts

### Client
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Server
- `npm run dev` - Start with nodemon + tsx
- `npm run build` - Compile TypeScript
- `npm run start` - Start production server
- `npm run seed` - Seed database with admin user

## Contributing

This is a private project for American Family Club. Contact the development team for access.

## License

Proprietary - All rights reserved by American Family Club

---

**Built with ❤️ for Aleppo's finest heritage club**
