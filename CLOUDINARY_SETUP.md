# Cloudinary Setup Guide - American Family Club

This guide will help you configure Cloudinary for image uploads in the AFC application.

## 🎯 Overview

The AFC application uses **two methods** for image uploads:

1. **Widget Upload (Client-side)** - Direct browser uploads via Cloudinary widget
2. **Backend Upload** - Upload through your server API (more secure, better control)

---

## 📝 Step 1: Create Cloudinary Account

1. Go to [https://cloudinary.com](https://cloudinary.com)
2. Sign up for a **free account** (includes 25GB storage & 25GB bandwidth/month)
3. Verify your email address

---

## 🔑 Step 2: Get Your Credentials

After logging in to your Cloudinary dashboard:

1. Go to **Dashboard** → **Account Details**
2. You'll find these credentials:
   - **Cloud Name** (e.g., `dxyz123abc`)
   - **API Key** (e.g., `123456789012345`)
   - **API Secret** (e.g., `abcdefghijklmnopqrstuvwxyz`)

---

## ⚙️ Step 3: Create Upload Preset

Upload presets define upload behavior and security rules.

### For Widget Upload:

1. Go to **Settings** → **Upload**
2. Scroll to **Upload presets**
3. Click **Add upload preset**
4. Configure:
   - **Preset name**: `afc_uploads` (or any name you prefer)
   - **Signing Mode**: **Unsigned** (for widget uploads)
   - **Folder**: `afc` (organizes your uploads)
   - **Unique filename**: ✅ Enabled
   - **Overwrite**: ❌ Disabled
   - **Allowed formats**: `jpg, jpeg, png, gif, webp, heic`
5. Click **Save**

> 📌 **Note**: Copy the preset name - you'll need it in Step 4!

---

## 🔧 Step 4: Configure Environment Variables

### Backend (.env)

Update `server/.env`:

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
CLOUDINARY_API_KEY=your_actual_api_key
CLOUDINARY_API_SECRET=your_actual_api_secret
```

**Example:**
```env
CLOUDINARY_CLOUD_NAME=dxyz123abc
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

### Frontend (.env.local)

Update `client/.env.local`:

```env
# Cloudinary (for widget uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
```

**Example:**
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=dxyz123abc
```

---

## 🎨 Step 5: Update Upload Preset in Code (Optional)

If you used a different preset name, update it here:

**File**: `client/components/ui/ImageUpload.tsx`

```typescript
// Line 49
uploadPreset: 'afc_uploads', // Change to your preset name
```

---

## 🧪 Step 6: Test the Upload

### Test Widget Upload (Client-side):

1. Restart both frontend and backend servers
2. Log in to admin panel
3. Go to **Facilities**, **Events**, or **Menus**
4. Click "Add New" or "Edit"
5. Try uploading an image
6. You should see the Cloudinary upload widget

### Test Backend Upload (API):

Using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/v1/upload/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "image=@/path/to/image.jpg"
```

---

## 📦 Folder Structure in Cloudinary

Your uploads will be organized like this:

```
Cloudinary Root
└── afc/
    ├── facilities/
    ├── events/
    ├── menu-categories/
    ├── menu-items/
    └── venues/
```

---

## ⚡ Optimization Settings

The backend automatically applies these optimizations:

- **Max dimensions**: 1200x800px (maintains aspect ratio)
- **Quality**: Auto (Cloudinary chooses best quality/size balance)
- **Format**: Auto (serves WebP to supported browsers)
- **Compression**: Enabled

---

## 🔒 Security Features

### Widget Upload:
- ✅ Unsigned preset (no API secret exposed)
- ✅ Format restrictions (only images)
- ✅ File size limit: 10MB (client-side)
- ✅ Folder restrictions

### Backend Upload:
- ✅ Authentication required (admin/staff only)
- ✅ File type validation (images only)
- ✅ File size limit: 5MB
- ✅ API secret never exposed to client

---

## 🐛 Troubleshooting

### Error: "Cloudinary is not configured"
- Check `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` in `client/.env.local`
- Restart Next.js dev server

### Error: "Upload preset not found"
- Verify preset name in Cloudinary dashboard
- Check preset is set to **Unsigned**
- Update preset name in `ImageUpload.tsx`

### Error: "Not authorized"
- Check backend credentials in `server/.env`
- Verify you're logged in as admin/staff
- Check authentication token

### Images not uploading (widget)
- Open browser DevTools → Console
- Check for CORS errors
- Verify `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is set
- Check Cloudinary widget script loaded

### Images not uploading (backend)
- Check server logs
- Verify Cloudinary credentials are correct
- Test connection: `curl https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload`

---

## 📊 Usage Limits (Free Tier)

- **Storage**: 25 GB
- **Bandwidth**: 25 GB/month
- **Transformations**: 25 credits/month
- **Images**: Unlimited

**Tip**: Monitor usage in Cloudinary Dashboard → Usage

---

## 🚀 Advanced Configuration (Optional)

### Custom Transformations

Edit `server/src/controllers/uploadController.js`:

```javascript
transformation: [
  { width: 1920, height: 1080, crop: 'limit' }, // 4K support
  { quality: 80 }, // Specific quality
  { fetch_format: 'auto' },
  { effect: 'sharpen:50' }, // Sharpen images
],
```

### Add Video Upload Support

1. Update multer filter to accept videos
2. Change `resource_type: 'image'` to `'video'`
3. Adjust file size limits

---

## ✅ Checklist

Before going live, verify:

- [ ] Cloudinary account created
- [ ] Upload preset configured (unsigned)
- [ ] Backend `.env` updated with all 3 credentials
- [ ] Frontend `.env.local` updated with cloud name
- [ ] Tested widget upload
- [ ] Tested backend upload
- [ ] Images appearing in Cloudinary dashboard
- [ ] Delete functionality tested
- [ ] Folder structure correct

---

## 📚 Additional Resources

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Upload Widget Docs](https://cloudinary.com/documentation/upload_widget)
- [Image Transformations](https://cloudinary.com/documentation/image_transformations)
- [Node.js SDK](https://cloudinary.com/documentation/node_integration)

---

**Need Help?** Check the Cloudinary dashboard → Support or contact their team.
