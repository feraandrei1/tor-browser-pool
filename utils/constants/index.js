const IS_PROD = process.env.NODE_ENV !== 'development';
const DEBUG = process.env.DEBUG === 'true';

// Tor configuration
const START_PORT = 9052;

// Bot configuration
const BATCH_COUNT = parseInt(process.env.BATCH_COUNT) || 2;
const TOTAL_VISITS = parseInt(process.env.TOTAL_VISITS) || 4;

// Timing
const PAGE_TIMEOUT = 30; // seconds
const VISIT_DURATION = 5; // seconds to stay on page

// Files
const URLS_FILE = 'urls.txt';
const IP_CHECK_URL = 'https://api.ipify.org/';

module.exports = {
  IS_PROD,
  DEBUG,
  START_PORT,
  BATCH_COUNT,
  TOTAL_VISITS,
  PAGE_TIMEOUT,
  VISIT_DURATION,
  URLS_FILE,
  IP_CHECK_URL,
};
