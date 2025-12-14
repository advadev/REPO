# Testimonial Images

This folder contains professional portrait photos for member testimonials displayed on the homepage.

## Required Images

Place the following images in this directory:

- `member-1.webp` - Professional portrait (square, 400x400px minimum)
- `member-2.webp` - Professional portrait (square, 400x400px minimum)
- `member-3.webp` - Professional portrait (square, 400x400px minimum)

## Image Guidelines

### Format
- **File format**: WebP (preferred) or JPG
- **Dimensions**: Square aspect ratio (1:1), minimum 400x400px
- **Optimal size**: 600x600px for retina displays
- **File size**: Keep under 100KB for optimal performance

### Photo Requirements
- Professional headshot or portrait style
- Clear, well-lit face (centered)
- Neutral or club-appropriate background
- Friendly, approachable expression
- Business casual or formal attire

### Privacy & Consent
- Ensure you have written consent from members to use their photos
- Photos should represent actual club members
- Consider diversity and representation

## Fallback Behavior

If images are not found or fail to load, the component will gracefully fall back to displaying the first initial of the member's name in a gradient circle (current behavior).

## Technical Details

Images are loaded using Next.js Image component with:
- Automatic optimization
- Lazy loading
- Responsive sizing
- Error handling with fallback to initials

---

**Note**: Until real member photos are added, the testimonials will display initials in gradient circles.
