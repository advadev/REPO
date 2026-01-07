const express = require('express');
const {
  getAllCashIncome,
  getCashIncomeByRange,
  getCashIncomeSummary,
  getCashIncomeByFacility,
  getDashboardStats,
  createCashIncome,
  updateCashIncome,
  verifyCashIncome,
  deleteCashIncome,
} = require('../controllers/cashIncomeController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const { checkFacilityAccess, applyFacilityFilter } = require('../middleware/facilityAccess');

// All routes require authentication
router.use(protect);

// Dashboard stats - Admin only
router.get('/dashboard', authorize('admin'), getDashboardStats);

// Get by facility - Admin only
router.get('/by-facility', authorize('admin'), getCashIncomeByFacility);

// Get summary - Admin only
router.get('/summary', authorize('admin'), getCashIncomeSummary);

// Get by range - Staff and Admin (staff see only their facilities)
router.get('/range', authorize('staff', 'admin'), applyFacilityFilter, getCashIncomeByRange);

// Main CRUD routes
router
  .route('/')
  .get(authorize('admin'), getAllCashIncome)
  .post(authorize('staff', 'admin'), checkFacilityAccess('facility'), createCashIncome);

router
  .route('/:id')
  .put(authorize('staff', 'admin'), updateCashIncome)
  .delete(authorize('admin'), deleteCashIncome);

// Verify route - Admin only
router.put('/:id/verify', authorize('admin'), verifyCashIncome);

module.exports = router;
