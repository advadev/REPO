const mongoose = require('mongoose');

const dailyCashIncomeSchema = new mongoose.Schema(
  {
    facility: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Facility',
      required: [true, 'Facility is required'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    amount: {
      usd: {
        type: Number,
        required: [true, 'USD amount is required'],
        min: [0, 'Amount cannot be negative'],
        default: 0,
      },
      syp: {
        type: Number,
        required: [true, 'SYP amount is required'],
        min: [0, 'Amount cannot be negative'],
        default: 0,
      },
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Submitted by user is required'],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
dailyCashIncomeSchema.index({ facility: 1, date: -1 });
dailyCashIncomeSchema.index({ date: -1 });
dailyCashIncomeSchema.index({ submittedBy: 1 });
dailyCashIncomeSchema.index({ isVerified: 1 });

// Ensure only one entry per facility per day
dailyCashIncomeSchema.index({ facility: 1, date: 1 }, { unique: true });

// Virtual for date display
dailyCashIncomeSchema.virtual('dateDisplay').get(function () {
  return this.date.toISOString().split('T')[0];
});

// Method to verify the income
dailyCashIncomeSchema.methods.verify = function (userId) {
  this.isVerified = true;
  this.verifiedBy = userId;
  this.verifiedAt = new Date();
  return this.save();
};

// Static method to get income by date range
dailyCashIncomeSchema.statics.getIncomeByDateRange = async function (startDate, endDate, facilityId = null) {
  const query = {
    date: {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    },
  };

  if (facilityId) {
    query.facility = facilityId;
  }

  return this.find(query)
    .populate('facility', 'name')
    .populate('submittedBy', 'name email')
    .populate('verifiedBy', 'name email')
    .sort({ date: -1 });
};

// Static method to get total income by date range
dailyCashIncomeSchema.statics.getTotalByDateRange = async function (startDate, endDate, facilityId = null) {
  const query = {
    date: {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    },
  };

  if (facilityId) {
    query.facility = facilityId;
  }

  const result = await this.aggregate([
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

// Static method to get income grouped by facility
dailyCashIncomeSchema.statics.getIncomeByFacility = async function (startDate, endDate) {
  return this.aggregate([
    {
      $match: {
        date: {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        },
      },
    },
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

module.exports = mongoose.model('DailyCashIncome', dailyCashIncomeSchema);
