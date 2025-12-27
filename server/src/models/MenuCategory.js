const mongoose = require('mongoose');

const MenuCategorySchema = new mongoose.Schema(
  {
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
MenuCategorySchema.index({ venue: 1 });
MenuCategorySchema.index({ isActive: 1 });
MenuCategorySchema.index({ venue: 1, order: 1 });

// Method to get localized name
MenuCategorySchema.methods.getLocalizedName = function (locale = 'en') {
  return this.name[locale] || this.name.en;
};

// Method to get localized description
MenuCategorySchema.methods.getLocalizedDescription = function (locale = 'en') {
  return this.description && this.description[locale]
    ? this.description[locale]
    : this.description && this.description.en;
};

// Ensure virtuals are included in JSON output
MenuCategorySchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('MenuCategory', MenuCategorySchema);
