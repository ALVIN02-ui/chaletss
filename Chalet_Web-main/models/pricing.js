const Season = require('./models/Season');

async function calculatePrice(basePrice, date) {
  const seasons = await Season.find({
    startDate: { $lte: date },
    endDate: { $gte: date }
  });
  if (!seasons.length) return basePrice;
  // if multiple, take highest multiplier
  const multiplier = Math.max(...seasons.map(s => s.multiplier));
  return basePrice * multiplier;
}

module.exports = { calculatePrice };
