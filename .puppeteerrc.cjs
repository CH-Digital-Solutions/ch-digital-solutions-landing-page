// Keep Puppeteer's Chrome inside the project so it is available during the
// Render build (npm install downloads it here; prerender.js launches it).
const { join } = require('path');

module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};
