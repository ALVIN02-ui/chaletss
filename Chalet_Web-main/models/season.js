const mongoose = require('mongoose');
const SeasonSchema = new mongoose.Schema({
  name: String,
  startDate: Date,
  endDate: Date,
  multiplier: Number // e.g., 1.25 for +25%
});
module.exports = mongoose.model('Season', SeasonSchema);
