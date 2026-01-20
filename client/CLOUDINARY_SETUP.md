# Cloudinary Setup Guide

## Overview

This guide will walk you through setting up Cloudinary for image upload functionality in the American Family Club admin panel.

**Cloudinary** is a cloud-based image and video management service that provides:
- 🚀 Fast, optimized image delivery via CDN
- 📤 Easy upload widget integration
- 🎨 On-the-fly image transformations (resize, crop, optimize)
- 💾 Secure cloud storage
- 🆓 Generous free tier (25 GB storage, 25 GB bandwidth/month)

## Why Cloudinary?

- **No backend code needed** - Upload directly from browser
- **Automatic optimization** - Images are automatically compressed and served in optimal formats
- **CDN delivery** - Fast image loading worldwide
- **Transformations** - Dynamic resizing, cropping, and effects
- **Professional** - Used by major companies globally

---

## Step 1: Create a Cloudinary Account

1. Go to [https://cloudinary.com/users/register_free](https://cloudinary.com/users/register_free)

2. Sign up for a free account using:
   - Email and password, OR
   - GitHub account, OR
   - Google account

3. Complete the registration process

4. You'll be redirected to your **Dashboard**

---

## Step 2: Get Your Cloud Name

On your Cloudinary Dashboard, you'll see your account details:

```
Cloud name: your-cloud-name
API Key: 123456789012345
API Secret: *********************
```

**Copy your Cloud Name** - you'll need this for the next step.

---

## Step 3: Create an Upload Preset

Upload presets define how files are uploaded and stored. Let's create one:

### 3.1 Navigate to Upload Presets

1. Click **Settings** (gear icon) in the top-right corner
2. Click the **Upload** tab
3. Scroll down to **Upload presets**
4. Click **Add upload preset**

### 3.2 Configure the Preset

**Preset name:** `ml_default` (or any name you prefer)

**Signing mode:** Select **Unsigned** ✅
- This allows uploads directly from the browser without backend authentication
- Perfect for admin panels where users are already authenticated

**Folder:** (optional)
- You can set a default folder like `afc`
- Or leave blank and specify folders in the code

**Advanced settings** (optional but recommended):

- **Allowed formats:** `jpg, jpeg, png, gif, webp, heic`
- **Max file size:** `10000000` (10MB in bytes)
- **Overwrite:** ❌ No (creates unique URLs for each upload)
- **Unique filename:** ✅ Yes (prevents naming conflicts)

**Save** the preset.

---

## Step 4: Configure Environment Variables

In your `client` folder, update your `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-actual-cloud-name
```

⚠️ **Important:**
- Replace `your-actual-cloud-name` with the Cloud Name from Step 2
- This value is **public** (that's why it starts with `NEXT_PUBLIC_`)
- The upload preset being "unsigned" makes this secure for browser uploads

### Example

If your cloud name is `afc-syria`, your configuration would be:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=afc-syria
```

---

## Step 5: Restart Development Server

After updating environment variables, restart your Next.js server:

```bash
# Stop the server (Ctrl + C)

# Start it again
cd client
npm run dev
```

Environment variables are only loaded on server start, so this step is **required**.

---

## Step 6: Test the Upload Functionality

### 6.1 Navigate to Admin Panel

1. Open your browser to `http://localhost:3000`
2. Log in to the admin panel
3. Go to any admin page with image upload:
   - **Facilities** (`/admin/facilities`)
   - **Events** (`/admin/events`)
   - **Menus** (`/admin/menus`)

### 6.2 Test Upload

1. Click **Add New** (Facility, Event, Category, or Item)
2. Scroll to the image upload section
3. Click the **upload area**
4. The Cloudinary widget should open
5. Select an image from your computer
6. The image should upload and display in the preview

### 6.3 Verify Upload

After uploading, check your Cloudinary dashboard:

1. Go to [https://cloudinary.com/console/media_library](https://cloudinary.com/console/media_library)
2. You should see your uploaded images
3. Images are organized by folder (`facilities`, `events`, `menu-categories`, `menu-items`)

---

## Troubleshooting

### Error: "Cloudinary is not configured"

**Cause:** The `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is not set or is still set to `your-cloud-name`

**Solution:**
1. Open `client/.env.local`
2. Update `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` with your actual cloud name
3. Restart the dev server

---

### Error: "Upload preset not found"

**Cause:** The upload preset `ml_default` doesn't exist in your Cloudinary account

**Solution:**
1. Go to Cloudinary Dashboard → Settings → Upload tab
2. Create a new upload preset named `ml_default`
3. Set it to **Unsigned**
4. Save

**Alternative:**
- Use a different preset name in your code
- Edit `client/components/ui/ImageUpload.tsx`
- Change line 49: `uploadPreset: 'ml_default'` to your preset name

---

### Widget Doesn't Open

**Cause:** Cloudinary script failed to load

**Solution:**
1. Check your internet connection
2. Check browser console for errors (F12 → Console tab)
3. Try clearing browser cache
4. Disable any ad blockers or script blockers

---

### Images Upload But Don't Display

**Cause:** CORS or network issue

**Solution:**
1. Check browser console for CORS errors
2. Verify the image URL in the network tab
3. Try opening the image URL directly in a new tab
4. Contact Cloudinary support if issue persists

---

## Upload Widget Customization

The upload widget is styled to match the AFC design system. You can customize it further in:

**File:** `client/lib/cloudinary.ts`

### Available Customization Options

```typescript
const widget = window.cloudinary.createUploadWidget({
  // Basic settings
  cloudName: 'your-cloud-name',
  uploadPreset: 'ml_default',

  // Upload options
  multiple: true,              // Allow multiple files
  maxFiles: 5,                 // Max number of files
  maxFileSize: 10485760,       // 10MB in bytes

  // Sources
  sources: [
    'local',                   // Computer files
    'url',                     // From URL
    'camera',                  // Webcam
    // 'dropbox',              // Dropbox (requires setup)
    // 'google_drive',         // Google Drive (requires setup)
  ],

  // Image editing
  cropping: true,              // Enable cropping
  croppingAspectRatio: 16/9,   // Fixed aspect ratio

  // Styling
  styles: {
    palette: {
      window: '#FFFFFF',
      windowBorder: '#1a4d2e',
      tabIcon: '#1a4d2e',
      // ... more colors
    }
  }
});
```

---

## Image Transformation Examples

Cloudinary allows on-the-fly transformations via URL parameters:

### Basic Usage

```typescript
import { getCloudinaryUrl } from '@/lib/cloudinary';

// Original image
const imageUrl = 'https://res.cloudinary.com/your-cloud/image/upload/v1234/sample.jpg';

// Resize to 400x300
const resized = getCloudinaryUrl('sample', {
  width: 400,
  height: 300,
  crop: 'fill'
});

// Optimize quality
const optimized = getCloudinaryUrl('sample', {
  quality: 'auto',
  format: 'auto'
});
```

### Advanced Transformations

```typescript
// Thumbnail
const thumb = getCloudinaryUrl('sample', {
  width: 150,
  height: 150,
  crop: 'thumb',
  quality: 80
});

// Hero image
const hero = getCloudinaryUrl('sample', {
  width: 1920,
  height: 1080,
  crop: 'fill',
  quality: 'auto'
});
```

---

## Best Practices

### 1. Use Folders

Organize images by feature:
- `facilities/` - Facility images
- `events/` - Event images
- `menu-categories/` - Category images
- `menu-items/` - Menu item images

This is already configured in the ImageUpload components.

### 2. Optimize Images

Always use `quality: 'auto'` and `format: 'auto'`:
- Automatically serves WebP to supported browsers
- Falls back to JPEG/PNG for older browsers
- Reduces file sizes by 30-80%

### 3. Lazy Loading

Use Next.js Image component with lazy loading:

```tsx
import Image from 'next/image';

<Image
  src={cloudinaryUrl}
  alt="Description"
  width={800}
  height={600}
  loading="lazy"
  quality={90}
/>
```

### 4. Responsive Images

Serve different sizes for different devices:

```tsx
<Image
  src={cloudinaryUrl}
  alt="Description"
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  quality={90}
/>
```

---

## Security Considerations

### Unsigned Uploads

- ✅ **Safe for admin panels** where users are authenticated
- ✅ **No API secrets exposed** in frontend code
- ✅ **Cloudinary validates** file types and sizes
- ❌ **Don't use** for public-facing upload forms (use signed uploads)

### Signed Uploads (Optional)

For public uploads, implement backend signing:

1. Create API endpoint in backend
2. Sign upload request with API Secret
3. Return signature to frontend
4. Use signed mode in widget

---

## Pricing & Limits

### Free Tier Includes:
- ✅ 25 GB storage
- ✅ 25 GB bandwidth/month
- ✅ 25,000 transformations/month
- ✅ Unlimited image uploads
- ✅ Basic video support

### When to Upgrade:
- If you exceed bandwidth (lots of traffic)
- If you need advanced features (AI, video encoding)
- If you need priority support

For most websites, the **free tier is sufficient** for years.

---

## Additional Resources

- 📚 [Cloudinary Documentation](https://cloudinary.com/documentation)
- 🎨 [Upload Widget Docs](https://cloudinary.com/documentation/upload_widget)
- 🔧 [Image Transformations](https://cloudinary.com/documentation/image_transformations)
- 💬 [Support](https://support.cloudinary.com/)

---

## Summary Checklist

Before going live, ensure:

- [ ] Cloudinary account created
- [ ] Cloud name obtained
- [ ] Upload preset created (`ml_default`, unsigned)
- [ ] Environment variable set (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`)
- [ ] Development server restarted
- [ ] Upload tested in all admin pages (Facilities, Events, Menus)
- [ ] Images visible in Cloudinary Media Library
- [ ] Images display correctly on admin forms
- [ ] Production environment variables configured (when deploying)

---

## Need Help?

If you encounter issues not covered in this guide:

1. Check the browser console for errors
2. Verify all environment variables are set correctly
3. Ensure the upload preset exists and is set to "unsigned"
4. Try with a different image file
5. Contact Cloudinary support at [https://support.cloudinary.com/](https://support.cloudinary.com/)

---

**Congratulations!** 🎉 You now have professional image upload functionality powered by Cloudinary in your American Family Club admin panel.
