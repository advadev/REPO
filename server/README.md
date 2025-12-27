# American Family Club - Backend API

Premium heritage club management system backend built with Node.js, Express, and MongoDB.

## Features

- **Authentication & Authorization** - JWT-based auth with role-based access control
- **User Management** - Admin and staff user management
- **Facility Management** - CRUD operations for club facilities
- **Event Management** - Create and manage club events
- **Venue Management** - Manage event venues
- **Menu System** - Digital menu with categories and items
- **Contact Forms** - Inquiry submission and management
- **Newsletter** - Subscription management
- **Image Upload** - Cloudinary integration for image hosting
- **Bilingual Support** - Arabic and English content
- **Rate Limiting** - API protection (100 req/15min)
- **Security** - Helmet, CORS, HTTP-only cookies

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken)
- **File Upload:** Multer + Cloudinary
- **Security:** Helmet, CORS, bcryptjs
- **Validation:** Mongoose schemas
- **Dev Tools:** Nodemon

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd server
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/afc

# JWT
JWT_SECRET=your-jwt-secret-here
JWT_REFRESH_SECRET=your-refresh-secret-here
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=30d

# Cloudinary (Get from https://cloudinary.com)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (Optional for MVP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@afcaleppo.com
FROM_NAME=American Family Club
```

4. **Seed the database** (Optional)
```bash
npm run seed
```

This creates:
- 1 Admin user: `admin@afcaleppo.com` / `Admin123!`
- 2 Staff users with assigned facilities
- Sample facilities, events, venues, menu items

## Usage

### Development
```bash
npm run dev
```

Server runs on `http://localhost:5000`

### Production
```bash
npm start
```

### Seed Database
```bash
npm run seed
```

## API Documentation

### Quick Links

- **[Full API Documentation](./API_DOCUMENTATION.md)** - Comprehensive guide with all endpoints
- **[Quick Reference](./API_QUICK_REFERENCE.md)** - One-page endpoint reference
- **[Upload Documentation](./UPLOAD_ENDPOINTS.md)** - Image upload guide
- **[Postman Collection](./postman_collection.json)** - Import into Postman for testing

### API Base URL

```
Development: http://localhost:5000/api/v1
Production: https://your-domain.com/api/v1
```

### Authentication

The API uses JWT tokens. After login, include the token in requests:

```bash
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Or use HTTP-only cookies (automatically set on login).

### Quick Start

1. **Login**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@afcaleppo.com","password":"Admin123!"}'
```

2. **Get Facilities** (Public)
```bash
curl http://localhost:5000/api/v1/facilities
```

3. **Create Facility** (Admin)
```bash
curl -X POST http://localhost:5000/api/v1/facilities \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "cafe",
    "name": {"en": "Cafe", "ar": "مقهى"},
    "slug": "cafe",
    "description": {"en": "Cozy cafe", "ar": "مقهى مريح"},
    "pricing": {"en": "50-200 SP", "ar": "50-200 ل.س"},
    "operatingHours": {"en": "8 AM - 10 PM", "ar": "8 ص - 10 م"},
    "amenities": ["WiFi"]
  }'
```

### Testing with Postman

1. Import `postman_collection.json` into Postman
2. The collection automatically saves the access token after login
3. All authenticated requests will use the saved token

## Project Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   │   ├── cloudinary.js
│   │   ├── db.js
│   │   └── multer.js
│   ├── controllers/     # Route controllers
│   │   ├── authController.js
│   │   ├── facilityController.js
│   │   ├── eventController.js
│   │   ├── venueController.js
│   │   ├── menuCategoryController.js
│   │   ├── menuItemController.js
│   │   ├── inquiryController.js
│   │   ├── subscriptionController.js
│   │   ├── userController.js
│   │   └── uploadController.js
│   ├── middleware/      # Custom middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── models/          # Database models
│   │   ├── User.js
│   │   ├── Facility.js
│   │   ├── Event.js
│   │   ├── Venue.js
│   │   ├── MenuCategory.js
│   │   ├── MenuItem.js
│   │   ├── Inquiry.js
│   │   └── Subscription.js
│   ├── routes/          # API routes
│   │   ├── authRoutes.js
│   │   ├── facilityRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── venueRoutes.js
│   │   ├── menuCategoryRoutes.js
│   │   ├── menuItemRoutes.js
│   │   ├── inquiryRoutes.js
│   │   ├── subscriptionRoutes.js
│   │   ├── userRoutes.js
│   │   └── uploadRoutes.js
│   ├── scripts/         # Utility scripts
│   │   └── seed.js
│   ├── services/        # Business logic
│   │   └── emailService.js
│   ├── utils/           # Helper functions
│   │   ├── asyncHandler.js
│   │   ├── ErrorResponse.js
│   │   └── jwtUtils.js
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env                 # Environment variables
├── .env.example         # Example env file
├── package.json
└── README.md
```

## API Endpoints Overview

### Authentication (5 endpoints)
- POST `/auth/login` - Login
- POST `/auth/logout` - Logout
- GET `/auth/me` - Get current user
- PUT `/auth/update-profile` - Update profile
- PUT `/auth/change-password` - Change password

### Users - Admin only (5 endpoints)
- GET `/users` - List all users
- GET `/users/:id` - Get user
- POST `/users` - Create user
- PUT `/users/:id` - Update user
- DELETE `/users/:id` - Delete user

### Facilities (5 endpoints)
- GET `/facilities` - List facilities (public)
- GET `/facilities/:idOrSlug` - Get facility (public)
- POST `/facilities` - Create facility (admin)
- PUT `/facilities/:id` - Update facility (admin/staff*)
- DELETE `/facilities/:id` - Delete facility (admin)

*Staff can only update their assigned facility

### Events - Admin only (5 endpoints)
- GET `/events` - List events (public)
- GET `/events/:idOrSlug` - Get event (public)
- POST `/events` - Create event
- PUT `/events/:id` - Update event
- DELETE `/events/:id` - Delete event

### Venues - Admin only (5 endpoints)
- GET `/venues` - List venues (public)
- GET `/venues/:idOrSlug` - Get venue (public)
- POST `/venues` - Create venue
- PUT `/venues/:id` - Update venue
- DELETE `/venues/:id` - Delete venue

### Menu Categories - Admin only (5 endpoints)
- GET `/menu-categories` - List categories (public)
- GET `/menu-categories/:idOrSlug` - Get category (public)
- POST `/menu-categories` - Create category
- PUT `/menu-categories/:id` - Update category
- DELETE `/menu-categories/:id` - Delete category

### Menu Items - Admin only (5 endpoints)
- GET `/menu-items` - List items (public)
- GET `/menu-items/:idOrSlug` - Get item (public)
- POST `/menu-items` - Create item
- PUT `/menu-items/:id` - Update item
- DELETE `/menu-items/:id` - Delete item

### Inquiries (4 endpoints)
- POST `/inquiries` - Submit inquiry (public)
- GET `/inquiries` - List inquiries (admin)
- GET `/inquiries/:id` - Get inquiry (admin)
- DELETE `/inquiries/:id` - Delete inquiry (admin)

### Subscriptions (4 endpoints)
- POST `/subscriptions/subscribe` - Subscribe (public)
- POST `/subscriptions/unsubscribe` - Unsubscribe (public)
- GET `/subscriptions` - List subscriptions (admin)
- DELETE `/subscriptions/:id` - Delete subscription (admin)

### Upload (3 endpoints)
- POST `/upload/image` - Upload single image (admin/staff)
- POST `/upload/images` - Upload multiple images (admin/staff)
- DELETE `/upload/:publicId` - Delete image (admin)

**Total: 51 endpoints**

## Security Features

- **Helmet** - Sets security HTTP headers
- **CORS** - Cross-origin resource sharing protection
- **Rate Limiting** - 100 requests per 15 minutes per IP
- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt with 12 salt rounds
- **HTTP-only Cookies** - Secure token storage
- **Role-based Access** - Admin/Staff permissions
- **Input Validation** - Mongoose schema validation

## Error Handling

All errors return a consistent JSON format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "stack": "..." // development only
  }
}
```

## Database Models

### User
- Admin and Staff roles
- Password hashing with bcrypt
- Staff assigned to specific facilities

### Facility
- Bilingual content (EN/AR)
- Multiple facility types (padel, cafe, restaurant, pool, gym, spa, etc.)
- Images, pricing, amenities, operating hours

### Event
- Bilingual content
- Categories (tournament, workshop, gala, family, sports, cultural)
- Venue reference
- Capacity and registration deadline

### Venue
- Bilingual content
- Capacity and amenities

### Menu Category & Item
- Bilingual content
- Category-item relationship
- Price, allergens, dietary info (vegetarian, vegan, gluten-free)

### Inquiry
- Contact form submissions
- Read/unread status

### Subscription
- Newsletter email subscriptions
- Active/inactive status

## Development

### Available Scripts

```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm run seed     # Seed database with sample data
```

### Testing

Use the included Postman collection or test with cURL:

```bash
# Health check
curl http://localhost:5000/health

# Get all facilities
curl http://localhost:5000/api/v1/facilities

# Login and save token
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@afcaleppo.com","password":"Admin123!"}' \
  | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4
```

## Deployment

### Environment Setup

1. Set `NODE_ENV=production`
2. Use strong JWT secrets
3. Configure production MongoDB (Atlas recommended)
4. Set up Cloudinary credentials
5. Configure production CORS (CLIENT_URL)

### Recommended Platforms

- **Railway** - Easy Node.js deployment
- **Render** - Free tier available
- **Heroku** - Traditional PaaS
- **DigitalOcean** - VPS option
- **AWS/GCP/Azure** - Enterprise solutions

### MongoDB

- **Local** - Good for development
- **MongoDB Atlas** - Free tier available, recommended for production

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running locally or update `MONGODB_URI` in `.env`

### JWT Token Error
```
Error: jwt must be provided
```
**Solution:** Include `Authorization: Bearer TOKEN` header in authenticated requests

### Cloudinary Upload Error
```
Error: Invalid cloud_name
```
**Solution:** Update Cloudinary credentials in `.env` from your Cloudinary dashboard

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change `PORT` in `.env` or stop the process using port 5000

## Contributing

This is a private project for American Family Club. For internal development:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## Support

For issues or questions:
- Check API documentation
- Review error messages
- Contact: dev@afcaleppo.com

## License

Copyright © 2025 American Family Club. All rights reserved.

---

**Built with ❤️ for American Family Club, Aleppo**
