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
    image: {
      type: String, // Featured image URL
      required: [true, 'Event image is required'],
    },
    category: {
      type: String,
      enum: ['tournament', 'workshop', 'gala', 'family', 'sports', 'cultural'],
      required: [true, 'Event category is required'],
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    location: {
      en: {
        type: String,
        required: [true, 'English location is required'],
      },
      ar: {
        type: String,
        required: [true, 'Arabic location is required'],
      },
    },
    facility: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Facility',
    },
    capacity: {
      type: Number,
      required: [true, 'Event capacity is required'],
      min: 1,
    },
    registeredCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    currency: {
      type: String,
      enum: ['USD', 'SYP'],
      default: 'USD',
    },
    registrationDeadline: {
      type: Date,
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
    registrants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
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
EventSchema.index({ slug: 1 });
EventSchema.index({ status: 1 });
EventSchema.index({ startDate: 1 });
EventSchema.index({ isFeatured: 1 });
EventSchema.index({ category: 1 });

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

// Method to check if event is full
EventSchema.methods.isFull = function () {
  return this.registeredCount >= this.capacity;
};

// Method to check if registration is open
EventSchema.methods.isRegistrationOpen = function () {
  const now = new Date();
  const deadlinePassed = this.registrationDeadline && this.registrationDeadline < now;
  const eventPassed = this.startDate < now;

  return !this.isFull() && !deadlinePassed && !eventPassed && this.status === 'upcoming';
};

// Virtual for remaining spots
EventSchema.virtual('remainingSpots').get(function () {
  return this.capacity - this.registeredCount;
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
