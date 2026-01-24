const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Facility type is required'],
      enum: ['padel', 'restaurant', 'cafe', 'pool', 'gym', 'vip-hall', 'other'],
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
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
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
    images: {
      type: [String], // Array of Cloudinary URLs
      default: [],
    },
    thumbnail: {
      type: String, // Main image URL
      required: [true, 'Thumbnail image is required'],
    },
    amenities: {
      en: {
        type: [String],
        default: [],
      },
      ar: {
        type: [String],
        default: [],
      },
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
    bookingRequired: {
      type: Boolean,
      default: false,
    },
    location: {
      building: String,
      floor: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    contactInfo: {
      phone: String,
      email: String,
      extension: String,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
FacilitySchema.index({ type: 1 });
// Note: slug index is already created by unique: true in schema
FacilitySchema.index({ isActive: 1 });
FacilitySchema.index({ isFeatured: 1 });

// Pre-save hook to generate slug from English name if not provided
FacilitySchema.pre('save', function (next) {
  if (!this.slug && this.name && this.name.en) {
    this.slug = this.name.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Virtual to get localized name
FacilitySchema.methods.getLocalizedName = function (locale = 'en') {
  return this.name[locale] || this.name.en;
};

// Virtual to get localized description
FacilitySchema.methods.getLocalizedDescription = function (locale = 'en') {
  return this.description[locale] || this.description.en;
};

// Ensure virtuals are included in JSON output
FacilitySchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Facility', FacilitySchema);
