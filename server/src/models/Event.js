const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    title: {
      en: {
        type: String,
        required: [true, 'English title is required'],
        trim: true,
      },
      ar: {
        type: String,
        required: [true, 'Arabic title is required'],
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
      type: String, // Main image URL for cards/listings
      required: [true, 'Thumbnail image is required'],
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
      set: (val) => {
        // Store only the date part (midnight UTC)
        if (val) {
          const date = new Date(val);
          return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        }
        return val;
      },
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
      set: (val) => {
        // Store only the date part (midnight UTC)
        if (val) {
          const date = new Date(val);
          return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        }
        return val;
      },
    },
    facility: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Facility',
    },
    ageRestriction: {
      min: {
        type: Number,
        min: 0,
      },
      max: {
        type: Number,
        min: 0,
      },
    },
    requirements: {
      en: {
        type: [String],
        default: [],
      },
      ar: {
        type: [String],
        default: [],
      },
    },
    status: {
      type: String,
      enum: ['draft', 'upcoming', 'ongoing', 'past', 'cancelled'],
      default: 'draft',
    },
    organizer: {
      name: String,
      contact: String,
    },
    tags: {
      type: [String],
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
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
EventSchema.index({ status: 1 });
EventSchema.index({ startDate: 1 });
EventSchema.index({ isFeatured: 1 });
EventSchema.index({ isActive: 1 });
// Compound index for common queries (active upcoming events sorted by date)
EventSchema.index({ isActive: 1, status: 1, startDate: 1 });

// Pre-save hook to generate slug
EventSchema.pre('save', function (next) {
  if (!this.slug && this.title && this.title.en) {
    this.slug = this.title.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Pre-save hook to update status based on dates
EventSchema.pre('save', function (next) {
  const now = new Date();

  if (this.status !== 'cancelled' && this.status !== 'draft') {
    if (this.endDate < now) {
      this.status = 'past';
    } else if (this.startDate <= now && this.endDate >= now) {
      this.status = 'ongoing';
    } else if (this.startDate > now) {
      this.status = 'upcoming';
    }
  }

  next();
});

// Method to get localized title
EventSchema.methods.getLocalizedTitle = function (locale = 'en') {
  return this.title[locale] || this.title.en;
};

// Method to get localized description
EventSchema.methods.getLocalizedDescription = function (locale = 'en') {
  return this.description[locale] || this.description.en;
};

// Ensure virtuals are included in JSON output
EventSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('Event', EventSchema);
