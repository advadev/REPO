const express = require('express');
const router = express.Router();
const {
  getArticles,
  getArticleById,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle
} = require('../controllers/articleController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getArticles);
router.get('/slug/:locale/:slug', getArticleBySlug);
router.get('/:id', getArticleById);

// Protected routes (Admin only)
router.post('/', protect, authorize('admin'), createArticle);
router.put('/:id', protect, authorize('admin'), updateArticle);
router.delete('/:id', protect, authorize('admin'), deleteArticle);

module.exports = router;
