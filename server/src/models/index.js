/**
 * Models Index
 * Central export point for all Mongoose models
 */

const User = require('./User');
const Facility = require('./Facility');
const Event = require('./Event');
const Venue = require('./Venue');
const MenuCategory = require('./MenuCategory');
const MenuItem = require('./MenuItem');
const Inquiry = require('./Inquiry');
const Subscription = require('./Subscription');

module.exports = {
  User,
  Facility,
  Event,
  Venue,
  MenuCategory,
  MenuItem,
  Inquiry,
  Subscription,
};
