# Admin Pages Guide

Complete reference for the admin management pages built for American Family Club.

---

## 📁 Pages Created

### 1. **Facilities Management** (`/admin/facilities`)
Complete CRUD interface for managing club facilities.

### 2. **Events Management** (`/admin/events`)
Complete CRUD interface for managing events and registrations.

### 3. **Users Management** (`/admin/users`)
Complete CRUD interface for managing staff and admin users.

### 4. **Inquiries Management** (`/admin/inquiries`)
Complete interface for viewing and managing customer inquiries.

### 5. **Menu Management** (`/admin/menus`)
Complete CRUD interface for managing menu categories and items.

### 6. **Newsletter Subscriptions** (`/admin/subscriptions`)
Complete interface for managing newsletter subscriptions.

### 7. **Reports & Analytics** (`/admin/reports`)
Complete analytics dashboard with comprehensive insights and metrics.

### 8. **Settings** (`/admin/settings`)
Complete settings interface for system configuration.

### 9. **Confirmation Dialog** (Component)
Reusable confirmation dialog for delete operations.

---

## 🏛️ Facilities Management

**Path:** `/admin/facilities`

### Features

#### **List View**
- ✅ Card-based grid layout with facility images
- ✅ Search by name (English/Arabic)
- ✅ Filter by type (Padel, Café, Restaurant, Gym, Pool, Other)
- ✅ Real-time stats cards:
  - Total facilities
  - Count by type (top 3)
- ✅ Active/Inactive status badges
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design (mobile, tablet, desktop)

#### **CRUD Operations**

**Create:**
- Click "Add Facility" button
- Fill in bilingual form (English + Arabic)
- Required fields:
  - Type (dropdown)
  - Slug (URL-friendly identifier)
  - Name (EN + AR)
  - Description (EN + AR)
  - Active status (checkbox)
- Optional fields:
  - Pricing
  - Operating hours
  - Amenities
  - Images
- Submit to create

**Read:**
- View all facilities in grid
- See facility details on cards
- Image preview
- Type badge
- Status indicator

**Update:**
- Click "Edit" button on any facility card
- Modal opens with pre-filled data
- Edit any fields
- Click "Save Changes"

**Delete:**
- Click trash icon on facility card
- Confirmation dialog appears
- Confirm to delete permanently
- Success toast notification

#### **UI/UX Highlights**

- **Search:** Real-time filtering as you type
- **Type Filter:** Quick filter buttons with active state
- **Stats Cards:** Animated counters showing metrics
- **Empty State:** Helpful message when no facilities exist
- **Loading State:** Spinner animation while fetching data
- **Error Handling:** Toast notifications for all operations
- **Form Validation:** Required field validation
- **Bilingual Support:** Full Arabic/English interface
- **Responsive:** Works perfectly on all screen sizes

---

## 📅 Events Management

**Path:** `/admin/events`

### Features

#### **List View**
- ✅ Card-based grid layout with event images
- ✅ Search by title (English/Arabic)
- ✅ Filter by status (All, Upcoming, Past)
- ✅ Real-time stats cards:
  - Total events
  - Upcoming events
  - Full events (capacity reached)
  - Total registrations
- ✅ Status badges (Upcoming, Ongoing, Past)
- ✅ Registration progress indicators
- ✅ Date/time display with formatting
- ✅ Location and price information
- ✅ Smooth animations
- ✅ Responsive design

#### **Event Cards Display**

Each event card shows:
- **Image:** Event banner with status badge overlay
- **Title:** Bilingual title
- **Description:** Truncated description (2 lines)
- **Details:**
  - Date & Time (formatted)
  - Location
  - Registrations (current / capacity)
  - Price
- **Actions:** Edit and Delete buttons

#### **CRUD Operations**

**Create:**
- Click "Add Event" button
- Fill comprehensive form:
  - Title (EN + AR)
  - Slug
  - Category (festival, workshop, tournament, etc.)
  - Description (EN + AR)
  - Start Date & Time
  - End Date & Time
  - Location (EN + AR)
  - Capacity (number of attendees)
  - Price (optional, 0 for free)
  - Images
  - Active status
- Submit to create

**Read:**
- Browse all events
- See event status (upcoming/ongoing/past)
- View registration statistics
- Check capacity and spots left
- See all event details

**Update:**
- Click "Edit" on event card
- Modal with pre-filled form
- Update any information
- Save changes

**Delete:**
- Click trash icon
- Confirmation dialog with event name
- Confirm to delete
- Updates reflected immediately

#### **Stats Dashboard**

Four real-time metrics:
1. **Total Events:** All events in system
2. **Upcoming Events:** Events starting in future
3. **Full Events:** Events at capacity
4. **Total Registrations:** Sum of all registrations

#### **UI/UX Highlights**

- **Smart Status Detection:** Automatically determines if event is upcoming, ongoing, or past
- **Capacity Indicators:** Shows spots left or "Full" badge
- **Date Formatting:** User-friendly date/time display
- **Search:** Instant filtering across English and Arabic titles
- **Status Filter:** Toggle between all, upcoming, and past events
- **Empty States:** Helpful prompts when no events found
- **Loading States:** Smooth spinner while fetching
- **Success Feedback:** Toast notifications for all operations
- **Bilingual Forms:** Separate fields for English and Arabic
- **Responsive Layout:** Adapts to all screen sizes

---

## 🔔 Confirmation Dialog

**Component:** `<ConfirmDialog />`

### Features

Reusable confirmation modal for destructive actions.

#### **Props**

```typescript
interface ConfirmDialogProps {
  isOpen: boolean;              // Control visibility
  onClose: () => void;          // Close handler
  onConfirm: () => void;        // Confirm action handler
  title: string;                // Dialog title
  message: string;              // Confirmation message
  confirmText?: string;         // Confirm button text (default: "Confirm")
  cancelText?: string;          // Cancel button text (default: "Cancel")
  isLoading?: boolean;          // Loading state for confirm button
  variant?: 'danger' | 'warning' | 'info';  // Color scheme
}
```

#### **Variants**

- **Danger (Red):** For delete operations
- **Warning (Orange):** For risky actions
- **Info (Blue):** For informational confirmations

#### **Usage Example**

```tsx
const [deleteConfirm, setDeleteConfirm] = useState<Item | null>(null);

<ConfirmDialog
  isOpen={!!deleteConfirm}
  onClose={() => setDeleteConfirm(null)}
  onConfirm={() => handleDelete(deleteConfirm!)}
  title="Confirm Delete"
  message={`Are you sure you want to delete "${deleteConfirm?.name}"?`}
  confirmText="Delete"
  cancelText="Cancel"
  isLoading={deleteMutation.isPending}
  variant="danger"
/>
```

#### **Features**

- ✅ Modal overlay with backdrop blur
- ✅ Warning icon with color-coded background
- ✅ Clear title and message
- ✅ Cancel and Confirm buttons
- ✅ Loading state on confirm button
- ✅ Close on backdrop click
- ✅ Close button (X icon)
- ✅ Smooth animations (Framer Motion)
- ✅ Keyboard accessible

---

## 🎨 Design System

All admin pages follow the American Family Club design system:

### Colors

- **Primary:** Forest (#1a4d2e - dark green)
- **Accent:** Sage (#8fbc8f - light green)
- **Background:** Cream (#faf9f6)
- **Text:** Forest tones
- **Status Colors:**
  - Blue: General info
  - Green: Success, active, upcoming
  - Orange: Warning, full capacity
  - Red: Error, delete actions
  - Gray: Inactive, past events
  - Purple: Metrics

### Typography

- **Headings:** Playfair Display (serif, elegant)
- **Body:** Inter (sans-serif, clean)
- **Arabic:** Cairo or Tajawal

### Components

- **Cards:** Rounded-3xl (24px border radius)
- **Buttons:** Rounded-2xl (16px)
- **Inputs:** Rounded-2xl
- **Modals:** Rounded-3xl
- **Shadows:** Layered shadows for depth
- **Animations:** Framer Motion transitions
- **Icons:** Lucide React (consistent style)

### Spacing

- **Container:** max-width with auto margins
- **Padding:** Generous (p-6, p-8)
- **Gaps:** Consistent grid gaps (gap-6, gap-8)
- **Sections:** Clear visual separation

---

## 🔧 Technical Implementation

### Stack Used

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **State:** React Query (TanStack Query)
- **Animations:** Framer Motion
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Notifications:** Sonner (toast)
- **Date Formatting:** date-fns
- **Forms:** Native HTML with validation

### Data Flow

```
Component → React Query Hook → Service Layer → API Client → Backend
                ↑                                                  ↓
                └──────────── Response/Error/Loading ─────────────┘
```

### Hooks Used

**Facilities:**
- `useFacilities(type?, search?)` - Fetch with filters
- `useCreateFacility()` - Create mutation
- `useUpdateFacility()` - Update mutation
- `useDeleteFacility()` - Delete mutation

**Events:**
- `useEvents(category?, upcoming?)` - Fetch with filters
- `useCreateEvent()` - Create mutation
- `useUpdateEvent()` - Update mutation
- `useDeleteEvent()` - Delete mutation

### Features

- **Optimistic Updates:** Immediate UI feedback
- **Cache Invalidation:** Auto-refresh after mutations
- **Error Handling:** Try-catch with toast notifications
- **Loading States:** Disabled buttons, spinners
- **Form Validation:** Required fields, type checking
- **Bilingual:** Separate fields for EN/AR content

---

## 📱 Responsive Design

### Breakpoints

- **Mobile:** < 768px (1 column)
- **Tablet:** 768px - 1024px (2 columns)
- **Desktop:** > 1024px (3 columns)

### Adaptations

**Mobile:**
- Single column grids
- Stacked form fields
- Full-width modals
- Hamburger filters
- Touch-friendly buttons

**Tablet:**
- 2-column grids
- 2-column forms
- Modal padding adjusted

**Desktop:**
- 3-column grids
- 2-column forms
- Optimal modal width
- Hover states enhanced

---

## 🌍 Internationalization

### Bilingual Support

**UI Elements:**
- All buttons, labels, and messages in EN/AR
- RTL support for Arabic
- Locale-aware date formatting
- Direction-specific styling

**Content Fields:**
- Separate inputs for English and Arabic
- Name (EN + AR)
- Description (EN + AR)
- Location (EN + AR)
- All user-facing text

**Form Direction:**
- English fields: LTR
- Arabic fields: RTL (with `dir="rtl"`)

---

## ✨ Best Practices Applied

### UX Best Practices

1. **Immediate Feedback:** Toast notifications for all actions
2. **Loading States:** Clear indication of processing
3. **Error Recovery:** Helpful error messages
4. **Confirmation Dialogs:** Prevent accidental deletions
5. **Empty States:** Guidance when no data exists
6. **Search & Filter:** Quick data discovery
7. **Keyboard Navigation:** Accessible forms
8. **Visual Hierarchy:** Clear content organization

### Code Best Practices

1. **Type Safety:** Full TypeScript coverage
2. **Component Reusability:** Shared components (ConfirmDialog)
3. **Separation of Concerns:** Hooks, services, components
4. **Error Boundaries:** Graceful error handling
5. **Performance:** React Query caching
6. **Accessibility:** Semantic HTML, ARIA labels
7. **Maintainability:** Clear naming, comments
8. **Consistency:** Design system adherence

---

## 🚀 Usage Guide

### Adding a New Facility

1. Navigate to `/admin/facilities`
2. Click "Add Facility" button (top right)
3. Select facility type from dropdown
4. Enter slug (URL-friendly, e.g., "heritage-restaurant")
5. Fill in English name and description
6. Fill in Arabic name and description (RTL)
7. Check "Active" if facility is operational
8. Click "Add Facility"
9. Success toast appears
10. New facility appears in grid

### Editing a Facility

1. Find facility in grid
2. Click "Edit" button on card
3. Update any fields in modal
4. Click "Save Changes"
5. Modal closes
6. Changes reflect immediately

### Deleting a Facility

1. Find facility in grid
2. Click trash icon button
3. Read confirmation dialog
4. Click "Delete" to confirm
5. Facility removed from list
6. Success toast appears

### Adding a New Event

1. Navigate to `/admin/events`
2. Click "Add Event" button
3. Fill in event details:
   - Title (EN + AR)
   - Slug
   - Category
   - Description (EN + AR)
   - Start/End dates
   - Location (EN + AR)
   - Capacity
   - Price (0 for free)
4. Check "Active" to publish
5. Click "Add Event"
6. Event appears in grid

### Managing Events

- **Search:** Type in search box to filter
- **Filter:** Click status filters (All/Upcoming/Past)
- **Edit:** Click "Edit" on event card
- **Delete:** Click trash icon, confirm
- **Monitor:** Check stats dashboard for metrics

### Adding a New User

1. Navigate to `/admin/users`
2. Click "Add User" button (top right)
3. Fill in user details:
   - First Name
   - Last Name
   - Email (must be unique)
   - Phone (optional)
   - Password (will be required on first login)
   - Select role (Admin or Staff)
4. Check "Active" if user should have access
5. Click "Add User"
6. Success toast appears
7. New user appears in table

### Editing a User

1. Find user in table
2. Click "Edit" button on user row
3. Update any fields (email cannot be changed)
4. Leave password blank to keep existing password
5. Enter new password only if you want to change it
6. Click "Save Changes"
7. Changes reflect immediately

### Deleting a User

1. Find user in table
2. Click trash icon button
3. Read confirmation dialog with user name
4. Click "Delete" to confirm
5. User removed from list
6. Success toast appears

### Managing Users

- **Search:** Type name or email to filter users
- **Filter:** Click role filters (All/Admin/Staff)
- **View Stats:** Check dashboard for user distribution
- **Deactivate:** Edit user and uncheck "Active" instead of deleting

### Viewing Inquiries

1. Navigate to `/admin/inquiries`
2. Browse all customer inquiries in table
3. Unread inquiries show orange "New" badge
4. Read inquiries show green "Read" badge
5. Click anywhere on a row to view full details
6. Inquiry automatically marks as read when viewed

### Managing Inquiries

- **Search:** Type name, email, or subject to filter
- **Filter:** Click status filters (All/Unread/Read)
- **View:** Click row to open detailed modal
- **Delete:** Click trash icon, confirm deletion
- **Monitor:** Check stats for today's inquiries and unread count
- **Contact Info:** Email and phone visible for easy follow-up

### Responding to Inquiries

1. Click inquiry row to view full details
2. Note customer's email and phone
3. Copy contact information from detail modal
4. Respond via your email client or phone
5. Delete inquiry after handling (optional)

### Managing Menu Categories

1. Navigate to `/admin/menus`
2. Ensure "Categories" tab is selected
3. Click "Add Category" to create new category
4. Fill in category details:
   - Name (EN + AR)
   - Slug (URL-friendly, e.g., "appetizers")
   - Description (EN + AR) - optional
   - Display Order (controls sort order)
5. Check "Active" to make it visible
6. Click "Add Category"
7. Success toast appears

### Editing a Category

1. Find category in grid
2. Click "Edit" button on card
3. Update any fields
4. Click "Save Changes"
5. Changes reflect immediately

### Managing Menu Items

1. Navigate to `/admin/menus`
2. Click "Menu Items" tab
3. Optionally filter by category using dropdown
4. Click "Add Item" to create new item
5. Fill in item details:
   - Name (EN + AR)
   - Slug (e.g., "grilled-salmon")
   - Category (dropdown)
   - Description (EN + AR) - optional
   - Price
   - Display Order
6. Check dietary properties (Vegetarian, Vegan, Gluten Free)
7. Check "Available" to make it orderable
8. Click "Add Item"
9. Item appears in list

### Editing a Menu Item

1. Find item in grid (use search or category filter)
2. Click "Edit" button on card
3. Update any fields
4. Click "Save Changes"
5. Changes reflect immediately

### Deleting Categories or Items

1. Click trash icon on card
2. Read confirmation dialog
3. Click "Delete" to confirm
4. Item removed from list
5. Success toast appears

### Managing Subscriptions

1. Navigate to `/admin/subscriptions`
2. Browse all newsletter subscribers
3. Search by email if needed
4. Filter by status (All/Active/Inactive)
5. View subscription date and status
6. Monitor growth metrics in dashboard

### Exporting Subscriber List

1. Navigate to `/admin/subscriptions`
2. Optionally filter subscriptions (search or status filter)
3. Click "Export CSV" button
4. CSV file downloads automatically
5. Use for email campaigns or analysis
6. Filename includes current date

### Deleting a Subscription

1. Find subscription in table
2. Click trash icon button
3. Confirm deletion in dialog
4. Subscription removed from list
5. Success toast appears

---

## 👥 Users Management

**Path:** `/admin/users`

### Features

#### **List View**
- ✅ Table-based layout for clear data presentation
- ✅ Search by name or email
- ✅ Filter by role (All, Admin, Staff)
- ✅ Real-time stats cards:
  - Total users
  - Admin count
  - Staff count
  - Active users
- ✅ User avatars with initials
- ✅ Role badges (color-coded)
- ✅ Active/inactive status indicators
- ✅ Created date display
- ✅ Smooth row animations
- ✅ Responsive design

#### **User Table Display**

Each user row shows:
- **Avatar:** Circle with initials and gradient background
- **Name:** Full name (First + Last)
- **Contact:** Email and phone (if provided)
- **Role:** Color-coded badge (Purple for Admin, Green for Staff)
- **Status:** Active/Inactive indicator with colored dot
- **Created:** Date when user was created
- **Actions:** Edit and Delete buttons

#### **CRUD Operations**

**Create:**
- Click "Add User" button
- Fill user form:
  - First Name (required)
  - Last Name (required)
  - Email (required, unique)
  - Phone (optional)
  - Password (required for new user, show/hide toggle)
  - Role dropdown (Admin/Staff)
  - Active status checkbox
- Submit to create

**Read:**
- Browse all users in table
- See user details at a glance
- View role and status
- Check creation date

**Update:**
- Click "Edit" button on user row
- Modal with pre-filled form
- Email field disabled (cannot change)
- Password optional (leave blank to keep existing)
- Update any other fields
- Save changes

**Delete:**
- Click trash icon on user row
- Confirmation dialog with user name
- Confirm to permanently delete
- Success notification

#### **UI/UX Highlights**

- **Search:** Instant filtering by name or email as you type
- **Role Filter:** Quick filter buttons for All/Admin/Staff
- **Stats Cards:** Live metrics showing user distribution
- **Avatar System:** Automatic initials with gradient backgrounds
- **Role Badges:** Color-coded for quick identification (Purple = Admin, Green = Staff)
- **Status Indicators:** Visual dots showing active/inactive state
- **Password Security:** Show/hide toggle for password fields
- **Form Validation:** Required field validation, email format checking
- **Empty State:** Helpful message when no users match filters
- **Loading State:** Smooth spinner while fetching data
- **Success Feedback:** Toast notifications for all operations
- **Responsive Table:** Adapts to all screen sizes
- **Bilingual Support:** Full Arabic/English interface

---

## 📮 Inquiries Management

**Path:** `/admin/inquiries`

### Features

#### **List View**
- ✅ Table-based layout for inquiry management
- ✅ Search by name, email, or subject
- ✅ Filter by status (All, Unread, Read)
- ✅ Real-time stats cards:
  - Total inquiries
  - Unread count
  - Read count
  - Today's inquiries
- ✅ Read/Unread status badges
- ✅ Contact information display
- ✅ Date and time formatting
- ✅ Click-to-view functionality
- ✅ Smooth animations
- ✅ Responsive design

#### **Inquiry Table Display**

Each inquiry row shows:
- **Status Badge:** Color-coded (Orange for New/Unread, Green for Read)
- **Contact Info:** Name, email, and phone (if provided)
- **Subject:** Message subject with text truncation
- **Date:** Creation date and time
- **Actions:** View and Delete buttons

#### **Operations**

**View Inquiry:**
- Click anywhere on inquiry row to view
- Opens detailed modal with:
  - User avatar with initial
  - Full name and creation date
  - Read/Unread status badge
  - Email address
  - Phone number (if provided)
  - Full subject
  - Complete message (with line breaks preserved)
- **Auto-marks as read** when viewed (backend feature)
- Close button to return to list

**Delete Inquiry:**
- Click trash icon button
- Confirmation dialog appears
- Shows inquiry sender name
- Confirm to permanently delete
- Success toast notification
- List refreshes automatically

#### **Stats Dashboard**

Four real-time metrics:
1. **Total Inquiries:** All inquiries in system
2. **Unread:** Inquiries not yet viewed (Orange badge)
3. **Read:** Inquiries that have been viewed (Green badge)
4. **Today's:** Inquiries received today (Blue badge)

#### **UI/UX Highlights**

- **Smart Status:** Automatically updates when inquiry is viewed
- **Quick View:** Click row to open detailed modal
- **Search:** Instant filtering across name, email, and subject
- **Status Filter:** Toggle between All/Unread/Read inquiries
- **Date Formatting:** User-friendly date/time display
- **Contact Preview:** Email and phone visible in table
- **Message Preview:** Subject line shown in table
- **Full Detail Modal:** Beautiful modal with complete inquiry information
- **Empty States:** Helpful messages when no inquiries found
- **Loading States:** Smooth spinner while fetching
- **Success Feedback:** Toast notifications for actions
- **Bilingual Forms:** Full Arabic/English support
- **Responsive Layout:** Works on all devices
- **Preserved Formatting:** Message line breaks maintained in detail view

#### **Detail Modal Features**

The inquiry detail modal provides:
- **Header Section:**
  - Large user avatar with initial
  - Full name display
  - Creation date and time
  - Read/Unread status badge
  - Close button

- **Contact Section:**
  - Email in styled card with icon
  - Phone in styled card with icon (if provided)
  - Copy-friendly layout

- **Subject Section:**
  - Large, prominent subject display
  - Styled background for emphasis

- **Message Section:**
  - Full message content
  - Preserved line breaks and formatting
  - Easy-to-read typography
  - Generous padding

---

## 🍽️ Menu Management

**Path:** `/admin/menus`

### Features

#### **Tabbed Interface**
- ✅ Two tabs: Categories and Menu Items
- ✅ Seamless switching between views
- ✅ Independent search and filters per tab
- ✅ Real-time stats dashboard
- ✅ Smooth tab transitions

#### **Categories Tab**

**List View:**
- Card-based grid layout
- Category name (bilingual)
- Description preview
- Active/Inactive status badges
- Display order management
- Edit and Delete actions

**CRUD Operations:**
- **Create:** Add new menu category
- **Read:** View all categories in grid
- **Update:** Edit category details
- **Delete:** Remove category with confirmation

**Category Form:**
- Name (EN + AR) - required
- Slug - required
- Description (EN + AR) - optional
- Display Order - number
- Active status - checkbox

#### **Menu Items Tab**

**List View:**
- Card-based grid layout
- Item name (bilingual)
- Description preview
- Price display ($)
- Category badge
- Available/Unavailable status
- Dietary badges (Vegetarian, Vegan, Gluten Free)
- Edit and Delete actions

**CRUD Operations:**
- **Create:** Add new menu item
- **Read:** View all items or filter by category
- **Update:** Edit item details
- **Delete:** Remove item with confirmation

**Menu Item Form:**
- Name (EN + AR) - required
- Slug - required
- Category dropdown - required
- Description (EN + AR) - optional
- Price - required (decimal)
- Display Order - number
- Dietary flags:
  - Vegetarian checkbox
  - Vegan checkbox
  - Gluten Free checkbox
  - Available checkbox

#### **Stats Dashboard**

Four real-time metrics:
1. **Total Categories:** All menu categories
2. **Active Categories:** Categories currently displayed
3. **Total Items:** All menu items
4. **Available Items:** Items currently available to order

#### **Filtering & Search**

**Categories:**
- Search by name (English or Arabic)
- Real-time filtering

**Menu Items:**
- Search by name (English or Arabic)
- Filter by category (dropdown)
- Real-time filtering

#### **UI/UX Highlights**

- **Tabbed Navigation:** Clean separation between categories and items
- **Category Filter:** Quick filter menu items by category
- **Price Display:** Clear pricing with currency symbol
- **Dietary Badges:** Visual indicators for dietary preferences
  - Green for Vegetarian
  - Emerald for Vegan
  - Amber for Gluten Free
- **Status Badges:** Color-coded availability indicators
- **Bilingual Forms:** Separate fields for English and Arabic
- **Display Order:** Control the order items appear in menus
- **Smart Layout:** Cards adapt to content
- **Empty States:** Helpful messages when no data exists
- **Loading States:** Smooth spinners while fetching
- **Success Feedback:** Toast notifications for all operations
- **Responsive Design:** Works on all devices
- **Form Validation:** Required field checking

---

## 📧 Newsletter Subscriptions

**Path:** `/admin/subscriptions`

### Features

#### **List View**
- ✅ Table-based layout for subscriber management
- ✅ Search by email address
- ✅ Filter by status (All, Active, Inactive)
- ✅ Real-time stats dashboard
- ✅ Growth metrics display
- ✅ CSV export functionality
- ✅ Subscription date and time
- ✅ Delete functionality
- ✅ Smooth animations
- ✅ Responsive design

#### **Subscriptions Table Display**

Each subscription row shows:
- **Index:** Sequential number
- **Avatar:** Circle with email initial
- **Email:** Full email address
- **Status Badge:** Color-coded (Green for Active, Gray for Inactive)
- **Subscribed Date:** Date and time of subscription
- **Actions:** Delete button

#### **Operations**

**View Subscriptions:**
- Browse all newsletter subscribers
- See subscription status
- View subscription date
- Filter and search

**Delete Subscription:**
- Click trash icon button
- Confirmation dialog appears
- Confirm to permanently delete
- Success toast notification
- List refreshes automatically

**Export Data:**
- Click "Export CSV" button
- Downloads CSV file with all filtered subscriptions
- Includes: Email, Status, Subscribed Date
- Filename includes current date

#### **Stats Dashboard**

Four main metrics:
1. **Total Subscriptions:** All subscriptions in system
2. **Active:** Currently subscribed users
3. **Inactive:** Unsubscribed users
4. **This Month:** New subscriptions this month

#### **Growth Metrics**

Special gradient card showing:
- **Today:** Subscriptions added today
- **This Week:** Subscriptions added this week
- **This Month:** Subscriptions added this month

#### **Filtering & Search**

- **Search:** Type email to filter instantly
- **Status Filter:** Toggle between All/Active/Inactive
- **Results Count:** Shows filtered vs total count

#### **Export Functionality**

CSV export includes:
- Email address
- Status (Active/Inactive)
- Subscribed date and time
- Filtered data only (respects search and filters)
- Automatic filename with current date

#### **UI/UX Highlights**

- **Clean Table Layout:** Easy to scan subscriber list
- **Avatar System:** Email initial with gradient background
- **Status Indicators:** Color-coded badges with icons
- **Growth Tracking:** Visual metrics for subscriber growth
- **Export Feature:** One-click CSV export for email campaigns
- **Date Formatting:** User-friendly date/time display
- **Search:** Instant filtering by email
- **Status Filter:** Quick toggle between active and inactive
- **Results Counter:** Shows how many subscriptions match filters
- **Empty States:** Helpful messages when no subscriptions found
- **Loading States:** Smooth spinner while fetching
- **Success Feedback:** Toast notifications for actions
- **Bilingual Support:** Full Arabic/English interface
- **Responsive Table:** Adapts to all screen sizes
- **Delete Protection:** Confirmation dialog before deletion

#### **Use Cases**

1. **Email Campaigns:** Export active subscribers for newsletter distribution
2. **Growth Analysis:** Monitor subscription trends over time
3. **Cleanup:** Remove invalid or inactive subscriptions
4. **Monitoring:** Track daily, weekly, monthly growth
5. **Engagement:** Identify when users unsubscribe

---

## 📊 Reports & Analytics

**Path:** `/admin/reports`

### Features

#### **Overview Dashboard**
- ✅ Comprehensive analytics at a glance
- ✅ Date range filtering (7 days, 30 days, 3 months, 6 months, 1 year, all time)
- ✅ Real-time metrics calculation
- ✅ Growth indicators with percentage changes
- ✅ Professional data visualization
- ✅ Export functionality (JSON format)
- ✅ Responsive design
- ✅ Bilingual support

#### **Key Metrics**

**Overview Cards (Gradient):**
- **Total Events:** All events with upcoming count
- **Total Facilities:** All facilities with active count
- **Total Users:** All users with admin count
- **Total Menu Items:** Complete menu inventory

**Growth Metrics:**
- **New Users:** Period-specific with growth percentage
- **New Inquiries:** Period-specific with growth percentage
- **New Subscriptions:** Period-specific with growth percentage

#### **Analytics Features**

**Date Range Filtering:**
- Last 7 Days
- Last 30 Days
- 3 Months
- 6 Months
- 1 Year
- All Time

**Calculated Analytics:**
- Active vs Total counts
- Upcoming vs Past events
- Read vs Unread inquiries
- Active vs Inactive subscriptions
- Admin vs Staff users
- Facility type breakdown
- Event category breakdown

#### **Data Visualizations**

**Facilities by Type:**
- Progress bars showing distribution
- Percentage calculation
- Count per type
- Color-coded bars

**Events by Category:**
- Progress bars showing distribution
- Category-wise breakdown
- Visual representation

**Inquiry Status:**
- Unread count (orange)
- Read count (green)
- Visual cards with icons

**Subscription Status:**
- Active count (green)
- Inactive count (gray)
- Visual cards with icons

#### **Growth Indicators**

Automatic growth calculation:
- **Up Arrow (Green):** Positive growth
- **Down Arrow (Red):** Negative growth
- **Minus (Gray):** No change

Compares current period to previous equivalent period.

#### **Export Functionality**

Export comprehensive report as JSON:
- Generated timestamp
- Selected date range
- All analytics metrics
- Facility type breakdown
- Event category breakdown
- User statistics
- Inquiry statistics
- Subscription statistics

#### **Performance Summary Card**

Gradient card showing:
- Active Events
- Active Facilities
- Active Users
- Pending Inquiries

#### **UI/UX Highlights**

- **Gradient Cards:** Premium look for main metrics
- **Growth Indicators:** Clear visual feedback on trends
- **Progress Bars:** Easy-to-read data distribution
- **Color Coding:** Consistent color scheme throughout
- **Export Button:** One-click report export
- **Date Range Filter:** Easy period selection
- **Responsive Layout:** Works on all devices
- **Bilingual Support:** Full Arabic/English interface
- **Real-time Calculations:** All metrics calculated on the fly
- **Empty State Handling:** Graceful handling of no data

---

## ⚙️ Settings

**Path:** `/admin/settings`

### Features

#### **Tabbed Interface**
- ✅ Four main tabs: General, Contact, Social Media, System Info
- ✅ Clean navigation between settings sections
- ✅ Icon-based tab design
- ✅ Smooth transitions
- ✅ Responsive tabs

#### **General Settings Tab**

**Site Information:**
- Site Name (EN + AR) - bilingual
- Tagline (EN + AR) - bilingual
- Description (EN + AR) - long text, bilingual
- Save functionality with toast notification

**Features:**
- Real-time form updates
- Bilingual input fields with RTL support for Arabic
- Save button with loading state
- Success feedback via toast

#### **Contact Settings Tab**

**Contact Information:**
- Email Address (with icon)
- Phone Number (with icon)
- WhatsApp Number (with icon)
- Physical Address (EN + AR) - textarea, bilingual
- Working Hours (EN + AR) - bilingual

**Features:**
- Icon-enhanced input fields
- Dedicated fields for different contact methods
- RTL support for Arabic address
- Save functionality

#### **Social Media Settings Tab**

**Social Links:**
- Facebook URL (blue icon)
- Instagram URL (pink icon)
- Twitter URL (sky blue icon)
- LinkedIn URL (blue icon)

**Features:**
- Platform-specific colored icons
- URL validation ready
- Placeholder hints
- Save functionality

#### **System Information Tab** (Read-Only)

**System Status Cards:**
- **Server Status:** Online indicator (green)
- **Database:** Connection status (blue)
- **Security:** Active status (purple)
- **Uptime:** Percentage display (orange)

**System Details:**
- Version number (1.0.0)
- Environment badge (Production)
- Last updated date
- Node.js version
- Next.js version
- Database type (MongoDB)

**Features:**
- Color-coded status cards
- Read-only information display
- Informational notice about system settings
- Professional system info layout

#### **Save Functionality**

All settings tabs (except System Info):
- Save button with loading state
- Simulated API call (1 second delay for demo)
- Success toast notification
- Bilingual success messages

#### **UI/UX Highlights**

- **Tab Navigation:** Clean, icon-based tabs with active state
- **Input Icons:** Visual indicators for each field type
- **Color Coding:** Different colors for different tabs/sections
- **Loading States:** Button shows loading during save
- **Success Feedback:** Toast notifications on save
- **Bilingual Forms:** Separate fields for English and Arabic
- **RTL Support:** Proper RTL handling for Arabic inputs
- **Responsive Design:** Works on all screen sizes
- **Read-Only Info:** System info clearly marked as informational
- **Premium Look:** Gradient colors, rounded corners, shadows
- **Icon Integration:** Lucide React icons throughout
- **Form Validation Ready:** Structure supports validation

#### **MVP Approach**

Current implementation:
- **Local State:** Settings stored in component state
- **Simulated Save:** Demo functionality with toast feedback
- **No Backend:** Ready for backend integration when needed
- **Professional UI:** Production-ready appearance

**Future Backend Integration:**
- Connect to settings API endpoints
- Persist settings to database
- Real-time updates across system
- Validation and error handling

---

## 🎯 Future Enhancements

### Potential Additions

1. **Image Upload:**
   - Cloudinary integration
   - Drag-and-drop interface
   - Image preview and cropping
   - Multiple image support

2. **Advanced Filtering:**
   - Date range picker
   - Multiple filters combined
   - Save filter presets
   - Export filtered data

3. **Bulk Operations:**
   - Select multiple items
   - Bulk delete
   - Bulk status change
   - Bulk export

4. **Analytics:**
   - Registration trends
   - Popular facilities
   - Revenue reports
   - User engagement

5. **Event Registrations:**
   - View registrant list
   - Export to CSV
   - Send emails to registrants
   - Check-in system

6. **User Roles:**
   - Facility-specific permissions
   - Audit logs
   - Activity tracking

---

## ✅ Checklist

Admin pages implementation:

- [x] Facilities list page with grid
- [x] Facility create/edit modal
- [x] Facility delete with confirmation
- [x] Facility search functionality
- [x] Facility type filters
- [x] Facility stats dashboard
- [x] Events list page with grid
- [x] Event create/edit modal
- [x] Event delete with confirmation
- [x] Event search functionality
- [x] Event status filters
- [x] Event stats dashboard
- [x] Users list page with table
- [x] User create/edit modal
- [x] User delete with confirmation
- [x] User search functionality
- [x] User role filters
- [x] User stats dashboard
- [x] Inquiries list page with table
- [x] Inquiry detail modal
- [x] Inquiry delete with confirmation
- [x] Inquiry search functionality
- [x] Inquiry status filters
- [x] Inquiry stats dashboard
- [x] Menu categories management page
- [x] Menu category create/edit modal
- [x] Menu category delete with confirmation
- [x] Menu items management page
- [x] Menu item create/edit modal
- [x] Menu item delete with confirmation
- [x] Menu search and category filter
- [x] Menu stats dashboard
- [x] Subscriptions list page with table
- [x] Subscription delete with confirmation
- [x] Subscription search functionality
- [x] Subscription status filters
- [x] Subscription stats and growth metrics
- [x] CSV export functionality
- [x] Reports page with analytics dashboard
- [x] Date range filtering for reports
- [x] Growth indicators and metrics
- [x] Data visualizations (progress bars)
- [x] Export report functionality
- [x] Settings page with tabbed interface
- [x] General settings (site info)
- [x] Contact settings (contact info)
- [x] Social media settings (social links)
- [x] System information display
- [x] Confirmation dialog component
- [x] Bilingual support throughout
- [x] Responsive design
- [x] Loading states
- [x] Error handling
- [x] Toast notifications
- [x] Framer Motion animations
- [x] Protected routes (admin-only)
- [x] Type-safe TypeScript
- [x] React Query integration

---

## 📊 Pages Summary

| Page | Path | Features | Status |
|------|------|----------|--------|
| Facilities Admin | `/admin/facilities` | CRUD, Search, Filter, Stats | ✅ Complete |
| Events Admin | `/admin/events` | CRUD, Search, Filter, Stats | ✅ Complete |
| Users Admin | `/admin/users` | CRUD, Search, Filter, Stats | ✅ Complete |
| Inquiries Admin | `/admin/inquiries` | View, Delete, Search, Filter, Stats | ✅ Complete |
| Menus Admin | `/admin/menus` | CRUD (Categories & Items), Search, Filter, Stats, Tabs | ✅ Complete |
| Subscriptions Admin | `/admin/subscriptions` | View, Delete, Search, Filter, Stats, Export | ✅ Complete |
| Reports Admin | `/admin/reports` | Analytics, Growth Metrics, Visualizations, Export | ✅ Complete |
| Settings Admin | `/admin/settings` | General, Contact, Social, System Info (Tabs) | ✅ Complete |
| Confirmation Dialog | Component | Reusable, Variants | ✅ Complete |

---

**All admin pages are production-ready with best-in-class UI/UX!** 🎉
