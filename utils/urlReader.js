const fs = require('fs');
const path = require('path');
const logger = require('./logger');

const readUrls = (filename) => {
  try {
    const content = fs.readFileSync(path.resolve(process.cwd(), filename), 'utf8');
    const urls = content.split('\n').map(u => u.trim()).filter(Boolean);
    if (!urls.length) throw new Error('No URLs found');
    return urls;
  } catch (err) {
    logger.error(`Failed to read URLs from ${filename}`);
    logger.debug(err.message);
    throw err;
  }
};

module.exports = readUrls;
