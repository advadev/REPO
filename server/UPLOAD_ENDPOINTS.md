# Image Upload API Documentation

## Overview
The American Family Club API supports image uploads to Cloudinary with automatic optimization.

## Features
- Single and multiple image uploads
- Automatic image optimization (max 1200x800px)
- Auto quality and format selection (WebP, etc.)
- Image deletion support
- File type validation (images only)
- File size limit: 5MB per image

## Setup

### 1. Cloudinary Configuration
Add your Cloudinary credentials to `.env`:

```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 2. Get Cloudinary Credentials
1. Sign up at https://cloudinary.com
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret
4. Paste into `.env` file

## API Endpoints

### 1. Upload Single Image

**Endpoint:** `POST /api/v1/upload/image`

**Authorization:** Required (Admin or Staff)

**Content-Type:** `multipart/form-data`

**Body:**
- `image` (file): Image file to upload

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/v1/upload/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "image=@/path/to/image.jpg"
```

**Response:**
```json
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "url": "https://res.cloudinary.com/...",
    "publicId": "afc/abc123",
    "width": 1200,
    "height": 800,
    "format": "jpg"
  }
}
```

---

### 2. Upload Multiple Images

**Endpoint:** `POST /api/v1/upload/images`

**Authorization:** Required (Admin or Staff)

**Content-Type:** `multipart/form-data`

**Body:**
- `images` (files): Up to 10 image files

**Example (cURL):**
```bash
curl -X POST http://localhost:5000/api/v1/upload/images \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "images=@/path/to/image1.jpg" \
  -F "images=@/path/to/image2.jpg"
```

**Response:**
```json
{
  "success": true,
  "message": "2 images uploaded successfully",
  "count": 2,
  "data": [
    {
      "url": "https://res.cloudinary.com/...",
      "publicId": "afc/abc123",
      "width": 1200,
      "height": 800,
      "format": "jpg"
    },
    {
      "url": "https://res.cloudinary.com/...",
      "publicId": "afc/def456",
      "width": 1000,
      "height": 750,
      "format": "png"
    }
  ]
}
```

---

### 3. Delete Image

**Endpoint:** `DELETE /api/v1/upload/:publicId`

**Authorization:** Required (Admin only)

**URL Parameters:**
- `publicId`: The Cloudinary public ID (e.g., "afc/abc123")

**Example (cURL):**
```bash
curl -X DELETE "http://localhost:5000/api/v1/upload/afc%2Fabc123" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Response:**
```json
{
  "success": true,
  "message": "Image deleted successfully",
  "data": {}
}
```

## Usage in Models

When creating/updating entities with images, use the returned `url` in your model:

```javascript
// Example: Creating a facility with images
const newFacility = {
  name: { en: "Padel Court", ar: "ملعب بادل" },
  images: [
    "https://res.cloudinary.com/...",  // From upload response
    "https://res.cloudinary.com/..."
  ]
};
```

## Image Transformations

All uploaded images are automatically:
- Resized to max 1200x800px (maintains aspect ratio)
- Optimized for quality (auto)
- Converted to best format (WebP when supported)
- Stored in the "afc" folder on Cloudinary

## Error Handling

### No File Uploaded
```json
{
  "success": false,
  "message": "Please upload an image",
  "errorCode": "NO_FILE"
}
```

### Invalid File Type
```json
{
  "success": false,
  "message": "Not an image! Please upload only images."
}
```

### File Too Large
```json
{
  "success": false,
  "message": "File too large. Maximum size is 5MB."
}
```

### Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route",
  "errorCode": "UNAUTHORIZED"
}
```

## Testing

### Using the Test Script
```bash
# 1. Place a test image in server directory as 'test-image.jpg'
# 2. Make sure server is running
# 3. Run the test script
node test-upload.js
```

### Using Postman
1. Create a new POST request to `http://localhost:5000/api/v1/upload/image`
2. Go to Authorization → Bearer Token → Paste your JWT token
3. Go to Body → form-data
4. Add key "image" and select "File" type
5. Choose an image file
6. Send request

## Notes

- Images are stored permanently on Cloudinary until deleted
- The `publicId` is needed to delete images later
- Store the `publicId` in your database along with the URL
- Maximum 10 images per batch upload
- Only JPG, PNG, GIF, WebP formats supported
