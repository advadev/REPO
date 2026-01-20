const Article = require('../models/Article');

// @desc    Get all articles
// @route   GET /api/v1/articles
// @access  Public (only published) / Admin (all)
exports.getArticles = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = {};

    // If not admin, only show published articles
    if (!req.user || req.user.role !== 'admin') {
      filter.status = 'published';
      filter.publishedAt = { $lte: new Date() };
    } else if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const articles = await Article.find(filter)
      .populate('author', 'name email')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Article.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: articles.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: articles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Get single article by ID
// @route   GET /api/v1/articles/:id
// @access  Public (if published) / Admin (any)
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('author', 'name email')
      .lean();

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check if user can view draft articles
    if (article.status !== 'published') {
      if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }
    }

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Get article by slug
// @route   GET /api/v1/articles/slug/:locale/:slug
// @access  Public (if published)
exports.getArticleBySlug = async (req, res) => {
  try {
    const { locale, slug } = req.params;

    const filter = {};
    if (locale === 'en') {
      filter['slug.en'] = slug;
    } else {
      filter['slug.ar'] = slug;
    }

    const article = await Article.findOne(filter)
      .populate('author', 'name email')
      .lean();

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check if article is published
    if (article.status !== 'published') {
      if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }
    }

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Create new article
// @route   POST /api/v1/articles
// @access  Private/Admin
exports.createArticle = async (req, res) => {
  try {
    // Add author from authenticated user
    req.body.author = req.user.id;

    const article = await Article.create(req.body);

    res.status(201).json({
      success: true,
      data: article
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Article with this slug already exists'
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to create article',
      error: error.message
    });
  }
};

// @desc    Update article
// @route   PUT /api/v1/articles/:id
// @access  Private/Admin
exports.updateArticle = async (req, res) => {
  try {
    let article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('author', 'name email');

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Article with this slug already exists'
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to update article',
      error: error.message
    });
  }
};

// @desc    Delete article
// @route   DELETE /api/v1/articles/:id
// @access  Private/Admin
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    await article.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};
