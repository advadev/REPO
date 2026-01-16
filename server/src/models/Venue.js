const mongoose = require('mongoose');

const VenueSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Venue type is required'],
      enum: ['restaurant', 'cafe', 'pizza', 'burger', 'bakery', 'juice-bar'],
    },
    name: {
      en: {
        type: String,
        required: [true, 'English name is required'],
        trim: true,
      },
      ar: {
        type: String,
        required: [true, 'Arabic name is required'],
        trim: true,
      },
    },
    description: {
      en: {
        type: String,
        required: [true, 'English description is required'],
      },
      ar: {
        type: String,
        required: [true, 'Arabic description is required'],
      },
    },
    image: {
      type: String, // Cloudinary URL
      required: [true, 'Venue image is required'],
    },
    cuisine: {
      en: String,
      ar: String,
    },
    operatingHours: {
      type: Map,
      of: {
        open: String,  // "09:00"
        close: String, // "22:00"
        closed: Boolean,
      },
      default: {},
    },
    contactInfo: {
      phone: String,
      extension: String,
    },
    qrCode: {
      type: String, // QR code image URL (generated)
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
// Note: slug index is already created by unique: true in schema
VenueSchema.index({ type: 1 });
VenueSchema.index({ isActive: 1 });

// Pre-save hook to generate slug
VenueSchema.pre('save', function (next) {
  if (!this.slug && this.name && this.name.en) {
    this.slug = this.name.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Method to get localized name
VenueSchema.methods.getLocalizedName = function (locale = 'en') {
  return this.name[locale] || this.name.en;
};

// Method to get localized description
VenueSchema.methods.getLocalizedDescription = function (locale = 'en') {
  return this.description[locale] || this.description.en;
};

// Ensure virtuals are included in JSON output
VenueSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Venue', VenueSchema);
