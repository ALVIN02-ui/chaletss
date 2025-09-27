// simple currency caching + fixer.io example
const axios = require('axios');
let cache = { rates: null, timestamp: 0 };

async function getRates() {
  const now = Date.now();
  if (cache.rates && now - cache.timestamp < 1000 * 60 * 60) return cache.rates;
  const resp = await axios.get(`https://api.exchangerate.host/latest?base=KES`);
  cache = { rates: resp.data.rates, timestamp: now };
  return cache.rates;
}

module.exports = { getRates };
