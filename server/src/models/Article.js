const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    en: {
      type: String,
      required: [true, 'English title is required'],
      trim: true
    },
    ar: {
      type: String,
      required: [true, 'Arabic title is required'],
      trim: true
    }
  },

  slug: {
    en: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    ar: {
      type: String,
      required: true,
      unique: true,
      trim: true
    }
  },

  content: {
    en: {
      type: String,
      required: [true, 'English content is required']
    },
    ar: {
      type: String,
      required: [true, 'Arabic content is required']
    }
  },

  featuredImage: {
    type: String,
    required: [true, 'Featured image is required']
  },

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },

  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },

  publishedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Indexes
// Note: slug.en and slug.ar indexes are already created by unique: true in schema
articleSchema.index({ status: 1, publishedAt: -1 });

// Auto-generate slug from title
articleSchema.pre('validate', function(next) {
  // Initialize slug object if it doesn't exist
  if (!this.slug) {
    this.slug = { en: '', ar: '' };
  }

  if (this.isModified('title.en') && !this.slug.en) {
    this.slug.en = this.title.en
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
  }

  if (this.isModified('title.ar') && !this.slug.ar) {
    this.slug.ar = this.title.ar
      .replace(/\s+/g, '-')
      .trim();
  }

  next();
});

// Set published date when status changes to published
articleSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

const Article = mongoose.model('Article', articleSchema);

module.exports = Article;
