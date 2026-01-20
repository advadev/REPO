const DailyCashIncome = require('../models/DailyCashIncome');
const ErrorResponse = require('../utils/ErrorResponse');
const asyncHandler = require('../utils/asyncHandler');
const { startOfDay, endOfDay, subDays } = require('date-fns');

/**
 * @desc    Get all cash income records
 * @route   GET /api/cash-income
 * @access  Private (Admin)
 */
exports.getAllCashIncome = asyncHandler(async (req, res, next) => {
  const { startDate, endDate, facilityId, isVerified } = req.query;

  let query = {};

  // Date range filter
  if (startDate && endDate) {
    query.date = {
      $gte: startOfDay(new Date(startDate)),
      $lte: endOfDay(new Date(endDate)),
    };
  }

  // Facility filter
  if (facilityId) {
    query.facility = facilityId;
  }

  // Verification filter
  if (isVerified !== undefined) {
    query.isVerified = isVerified === 'true';
  }

  // For staff users, only show records they submitted
  if (req.user.role === 'staff') {
    query.submittedBy = req.user.id;
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 30;
  const skip = (page - 1) * limit;

  const [cashIncomeRecords, total] = await Promise.all([
    DailyCashIncome.find(query)
      .populate('facility', 'name type')
      .populate('submittedBy', 'name email')
      .populate('verifiedBy', 'name email')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    DailyCashIncome.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count: cashIncomeRecords.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: cashIncomeRecords,
  });
});

/**
 * @desc    Get cash income by date range
 * @route   GET /api/cash-income/range
 * @access  Private (Admin/Staff)
 */
exports.getCashIncomeByRange = asyncHandler(async (req, res, next) => {
  const { startDate, endDate, facilityId } = req.query;

  if (!startDate || !endDate) {
    return next(new ErrorResponse('Please provide start and end dates', 400));
  }

  // Build query with date range
  let query = {
    date: {
      $gte: startOfDay(new Date(startDate)),
      $lte: endOfDay(new Date(endDate)),
    },
  };

  // Add facility filter (from middleware for staff, optional for admin)
  if (req.facilityFilter) {
    query = { ...query, ...req.facilityFilter };
  } else if (facilityId) {
    query.facility = facilityId;
  }

  // For staff users, only show records they submitted
  if (req.user.role === 'staff') {
    query.submittedBy = req.user.id;
  }

  const records = await DailyCashIncome.find(query)
    .populate('facility', 'name type')
    .populate('submittedBy', 'name email')
    .populate('verifiedBy', 'name email')
    .sort({ date: -1 })
    .lean();

  res.status(200).json({
    success: true,
    count: records.length,
    data: records,
  });
});

/**
 * @desc    Get total cash income summary
 * @route   GET /api/cash-income/summary
 * @access  Private (Admin)
 */
exports.getCashIncomeSummary = asyncHandler(async (req, res, next) => {
  const { startDate, endDate, facilityId } = req.query;

  if (!startDate || !endDate) {
    return next(new ErrorResponse('Please provide start and end dates', 400));
  }

  // Build query
  const query = {
    date: {
      $gte: startOfDay(new Date(startDate)),
      $lte: endOfDay(new Date(endDate)),
    },
  };

  if (facilityId) {
    query.facility = facilityId;
  }

  // For staff users, only show their submissions
  if (req.user.role === 'staff') {
    query.submittedBy = req.user.id;
  }

  // Calculate total using aggregation
  const result = await DailyCashIncome.aggregate([
    { $match: query },
    {
      $group: {
        _id: null,
        totalUsd: { $sum: '$amount.usd' },
        totalSyp: { $sum: '$amount.syp' },
        count: { $sum: 1 },
      },
    },
  ]);

  const total = result.length > 0
    ? result[0]
    : { totalUsd: 0, totalSyp: 0, count: 0 };

  res.status(200).json({
    success: true,
    data: total,
  });
});

/**
 * @desc    Get cash income by facility
 * @route   GET /api/cash-income/by-facility
 * @access  Private (Admin)
 */
exports.getCashIncomeByFacility = asyncHandler(async (req, res, next) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return next(new ErrorResponse('Please provide start and end dates', 400));
  }

  // Build match query
  const matchQuery = {
    date: {
      $gte: startOfDay(new Date(startDate)),
      $lte: endOfDay(new Date(endDate)),
    },
  };

  // For staff users, only show their submissions
  if (req.user.role === 'staff') {
    matchQuery.submittedBy = req.user.id;
  }

  // Get income by facility using aggregation
  const byFacility = await DailyCashIncome.aggregate([
    { $match: matchQuery },
    {
      $group: {
        _id: '$facility',
        totalUsd: { $sum: '$amount.usd' },
        totalSyp: { $sum: '$amount.syp' },
        count: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: 'facilities',
        localField: '_id',
        foreignField: '_id',
        as: 'facilityInfo',
      },
    },
    {
      $unwind: '$facilityInfo',
    },
    {
      $project: {
        _id: 1,
        facilityName: '$facilityInfo.name',
        facilityType: '$facilityInfo.type',
        totalUsd: 1,
        totalSyp: 1,
        count: 1,
      },
    },
    {
      $sort: { totalUsd: -1 },
    },
  ]);

  res.status(200).json({
    success: true,
    count: byFacility.length,
    data: byFacility,
  });
});

/**
 * @desc    Get today's dashboard stats
 * @route   GET /api/cash-income/dashboard
 * @access  Private (Admin)
 */
exports.getDashboardStats = asyncHandler(async (req, res, next) => {
  const now = new Date();
  const today = { start: startOfDay(now), end: endOfDay(now) };
  const yesterday = { start: startOfDay(subDays(now, 1)), end: endOfDay(subDays(now, 1)) };
  const last7Days = { start: startOfDay(subDays(now, 7)), end: endOfDay(now) };
  const last30Days = { start: startOfDay(subDays(now, 30)), end: endOfDay(now) };

  // Build base query for staff filtering
  const buildQuery = (start, end) => {
    const query = {
      date: {
        $gte: new Date(start),
        $lte: new Date(end),
      },
    };

    // For staff users, only show their submissions
    if (req.user.role === 'staff') {
      query.submittedBy = req.user.id;
    }

    return query;
  };

  // Get totals for each period using aggregation
  const getTotalByRange = async (start, end) => {
    const query = buildQuery(start, end);
    const result = await DailyCashIncome.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          totalUsd: { $sum: '$amount.usd' },
          totalSyp: { $sum: '$amount.syp' },
          count: { $sum: 1 },
        },
      },
    ]);

    return result.length > 0
      ? result[0]
      : { totalUsd: 0, totalSyp: 0, count: 0 };
  };

  // Get by facility for today
  const getByFacility = async (start, end) => {
    const matchQuery = buildQuery(start, end);

    return DailyCashIncome.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$facility',
          totalUsd: { $sum: '$amount.usd' },
          totalSyp: { $sum: '$amount.syp' },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'facilities',
          localField: '_id',
          foreignField: '_id',
          as: 'facilityInfo',
        },
      },
      {
        $unwind: '$facilityInfo',
      },
      {
        $project: {
          _id: 1,
          facilityName: '$facilityInfo.name',
          facilityType: '$facilityInfo.type',
          totalUsd: 1,
          totalSyp: 1,
          count: 1,
        },
      },
      {
        $sort: { totalUsd: -1 },
      },
    ]);
  };

  // Get totals for each period
  const [todayTotal, yesterdayTotal, last7DaysTotal, last30DaysTotal, todayByFacility] = await Promise.all([
    getTotalByRange(today.start, today.end),
    getTotalByRange(yesterday.start, yesterday.end),
    getTotalByRange(last7Days.start, last7Days.end),
    getTotalByRange(last30Days.start, last30Days.end),
    getByFacility(today.start, today.end),
  ]);

  res.status(200).json({
    success: true,
    data: {
      today: todayTotal,
      yesterday: yesterdayTotal,
      last7Days: last7DaysTotal,
      last30Days: last30DaysTotal,
      todayByFacility,
    },
  });
});

/**
 * @desc    Create cash income record
 * @route   POST /api/cash-income
 * @access  Private (Staff/Admin)
 */
exports.createCashIncome = asyncHandler(async (req, res, next) => {
  const { facility, date, amount, notes } = req.body;

  // Check if record already exists for this facility and date
  const existingRecord = await DailyCashIncome.findOne({
    facility,
    date: {
      $gte: startOfDay(new Date(date)),
      $lte: endOfDay(new Date(date)),
    },
  });

  if (existingRecord) {
    return next(
      new ErrorResponse(
        'Cash income for this facility and date already exists. Please update the existing record.',
        400
      )
    );
  }

  // Create new record
  const cashIncome = await DailyCashIncome.create({
    facility,
    date: startOfDay(new Date(date)),
    amount,
    notes,
    submittedBy: req.user.id,
  });

  // Populate the record before sending
  await cashIncome.populate([
    { path: 'facility', select: 'name type' },
    { path: 'submittedBy', select: 'name email' },
  ]);

  res.status(201).json({
    success: true,
    data: cashIncome,
  });
});

/**
 * @desc    Update cash income record
 * @route   PUT /api/cash-income/:id
 * @access  Private (Staff/Admin)
 */
exports.updateCashIncome = asyncHandler(async (req, res, next) => {
  let cashIncome = await DailyCashIncome.findById(req.params.id);

  if (!cashIncome) {
    return next(new ErrorResponse(`Cash income not found with id ${req.params.id}`, 404));
  }

  // Check if user owns the record or is admin
  if (cashIncome.submittedBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to update this record', 403));
  }

  // Check if staff user has access to this facility
  if (req.user.role === 'staff' && !req.user.hasAccessToFacility(cashIncome.facility)) {
    return next(new ErrorResponse('You do not have access to this facility', 403));
  }

  // Prevent updating verified records unless admin
  if (cashIncome.isVerified && req.user.role !== 'admin') {
    return next(new ErrorResponse('Cannot update verified records', 403));
  }

  const { amount, notes } = req.body;

  cashIncome = await DailyCashIncome.findByIdAndUpdate(
    req.params.id,
    { amount, notes },
    { new: true, runValidators: true }
  ).populate([
    { path: 'facility', select: 'name type' },
    { path: 'submittedBy', select: 'name email' },
    { path: 'verifiedBy', select: 'name email' },
  ]);

  res.status(200).json({
    success: true,
    data: cashIncome,
  });
});

/**
 * @desc    Verify cash income record
 * @route   PUT /api/cash-income/:id/verify
 * @access  Private (Admin only)
 */
exports.verifyCashIncome = asyncHandler(async (req, res, next) => {
  const cashIncome = await DailyCashIncome.findById(req.params.id);

  if (!cashIncome) {
    return next(new ErrorResponse(`Cash income not found with id ${req.params.id}`, 404));
  }

  if (cashIncome.isVerified) {
    return next(new ErrorResponse('This record is already verified', 400));
  }

  await cashIncome.verify(req.user.id);

  await cashIncome.populate([
    { path: 'facility', select: 'name type' },
    { path: 'submittedBy', select: 'name email' },
    { path: 'verifiedBy', select: 'name email' },
  ]);

  res.status(200).json({
    success: true,
    data: cashIncome,
  });
});

/**
 * @desc    Delete cash income record
 * @route   DELETE /api/cash-income/:id
 * @access  Private (Admin only)
 */
exports.deleteCashIncome = asyncHandler(async (req, res, next) => {
  const cashIncome = await DailyCashIncome.findById(req.params.id);

  if (!cashIncome) {
    return next(new ErrorResponse(`Cash income not found with id ${req.params.id}`, 404));
  }

  await cashIncome.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});

