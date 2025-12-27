const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuCategory',
      required: [true, 'Category is required'],
    },
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Venue',
      required: [true, 'Venue is required'],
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
      en: String,
      ar: String,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    currency: {
      type: String,
      enum: ['USD', 'SYP'],
      default: 'USD',
    },
    image: {
      type: String, // Cloudinary URL
    },
    ingredients: {
      en: {
        type: [String],
        default: [],
      },
      ar: {
        type: [String],
        default: [],
      },
    },
    allergens: {
      en: {
        type: [String],
        default: [],
      },
      ar: {
        type: [String],
        default: [],
      },
    },
    dietaryInfo: {
      type: [String],
      enum: ['vegetarian', 'vegan', 'gluten-free', 'halal'],
      default: [],
    },
    calories: {
      type: Number,
      min: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    preparationTime: {
      type: Number, // in minutes
      min: 0,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
MenuItemSchema.index({ category: 1 });
MenuItemSchema.index({ venue: 1 });
MenuItemSchema.index({ isAvailable: 1 });
MenuItemSchema.index({ isPopular: 1 });
MenuItemSchema.index({ venue: 1, category: 1, order: 1 });

// Method to get localized name
MenuItemSchema.methods.getLocalizedName = function (locale = 'en') {
  return this.name[locale] || this.name.en;
};

// Method to get localized description
MenuItemSchema.methods.getLocalizedDescription = function (locale = 'en') {
  return this.description && this.description[locale]
    ? this.description[locale]
    : this.description && this.description.en;
};

// Method to format price
MenuItemSchema.methods.getFormattedPrice = function () {
  const symbol = this.currency === 'USD' ? '$' : 'ل.س';
  return `${symbol}${this.price.toFixed(2)}`;
};

// Ensure virtuals are included in JSON output
MenuItemSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);
