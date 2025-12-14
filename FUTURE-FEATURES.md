# Future Features & Enhancements

This document tracks features that are planned for post-MVP releases.

## Call Waiter Feature (Post-MVP)

### Mobile Sticky Button
Add a sticky bottom button on mobile menu pages that allows customers to call the waiter directly.

**Implementation:**
```tsx
{/* Mobile Sticky Call Waiter Button - Only visible on mobile */}
<div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-2xl border-t border-forest-100">
  <div className="container mx-auto px-4 py-3">
    <a
      href={`tel:${venue.phone}`}
      className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-forest-700 to-forest-600 hover:from-forest-600 hover:to-forest-500 active:scale-95 text-white font-bold rounded-xl transition-all shadow-lg text-base"
    >
      <Phone className="w-5 h-5" />
      {locale === 'ar' ? 'اطلب من النادل' : 'Call Waiter'}
    </a>
  </div>
</div>
```

**Location:**
- File: `client/app/[locale]/menu/[venueSlug]/page.tsx`
- Add before closing `</main>` tag

**Benefits:**
- Quick access to waiter service
- Better customer experience for QR menu users
- Direct phone call to venue

---

## Table Number Tracking (Post-MVP)

### QR Code with Table Parameter
Generate QR codes with table numbers embedded in the URL for better service tracking.

**URL Format:**
```
https://yoursite.com/en/menu/heritage-restaurant?table=5
https://yoursite.com/ar/menu/afc-pizzeria?table=12
```

**Implementation:**
```tsx
// Add searchParams to page
export default async function VenueMenuPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; venueSlug: string }>;
  searchParams: Promise<{ table?: string }>;
}) {
  const { table } = await searchParams;

  // Display table badge in header
  {table && (
    <div className="px-4 py-2 bg-gradient-to-r from-forest-700 to-forest-600 rounded-xl shadow-lg">
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4 text-sage-300" />
        <div className="text-left">
          <p className="text-xs text-sage-300 font-medium">
            {locale === 'ar' ? 'طاولة' : 'Table'}
          </p>
          <p className="text-lg font-bold text-white leading-none">
            {table}
          </p>
        </div>
      </div>
    </div>
  )}
}
```

**Benefits:**
- Kitchen/waiters know which table ordered
- Better order tracking
- Analytics on table usage

---

## Online Ordering System (Post-MVP)

### Add to Cart Functionality
Allow customers to build orders directly from the QR menu.

**Features:**
- Add items to cart
- Modify quantities
- Special instructions
- Submit order to kitchen
- Real-time order status

**Tech Stack:**
- React Context for cart state
- WebSocket for real-time updates
- Backend order management API

---

## Payment Integration (Post-MVP)

### Pay at Table
Integrate payment gateway for customers to pay directly from their phone.

**Options:**
- Credit/Debit cards
- Digital wallets (Apple Pay, Google Pay)
- Local payment methods

---

## WiFi Password Feature

### Auto-copy WiFi Password
Currently venue phone is used, but can add dedicated WiFi password field.

**Add to Venue model:**
```typescript
interface Venue {
  // ... existing fields
  wifiNetwork?: string;
  wifiPassword?: string;
}
```

**Display on page:**
```tsx
{venue.wifiPassword && (
  <button
    onClick={() => navigator.clipboard.writeText(venue.wifiPassword)}
    className="flex items-center gap-2 text-sage-700 hover:text-sage-800"
  >
    <Wifi className="w-4 h-4" />
    <span>WiFi: {venue.wifiNetwork || 'AFC Guest'}</span>
  </button>
)}
```

---

## Reservation System (Post-MVP)

### Online Table Booking
The "Reserve Table" button currently calls the phone number. Can be enhanced to:
- Show available time slots
- Table size selection
- Special requests
- Confirmation email
- Calendar integration

---

## Analytics & Insights (Post-MVP)

### Menu Analytics
Track which items are most viewed/popular:
- View counts per item
- Most scanned QR codes
- Peak ordering times
- Popular combinations

---

## Multi-language Menu Images (Post-MVP)

### Language-specific Food Photos
Different images for Arabic vs English menus if needed for cultural/regional variations.

```typescript
interface MenuItem {
  image?: string;
  images?: {
    en?: string;
    ar?: string;
  };
}
```

---

## Allergen Filtering (Post-MVP)

### Advanced Dietary Filters
Allow users to filter menu by:
- No allergens (nuts, dairy, gluten, etc.)
- Dietary preferences (vegan, vegetarian, halal)
- Spice level
- Calories

---

## Waiter Call Notifications (Post-MVP)

### Real-time Waiter Alerts
When customer clicks "Call Waiter":
- Send notification to waiter app/device
- Show table number
- Track response time
- Customer sees "Waiter notified" message

**Tech Requirements:**
- WebSocket or Firebase Cloud Messaging
- Waiter dashboard/mobile app
- Notification system

---

## Notes
- All features should maintain the premium design aesthetic
- Ensure mobile-first approach
- Bilingual support (EN/AR) required
- Consider accessibility (WCAG AA standards)
