const { createBrowser } = require('../core/puppeteer');
const { logger } = require('../utils');
const { IP_CHECK_URL, PAGE_TIMEOUT, VISIT_DURATION } = require('../utils/constants');

const getIP = async (page) => {
  try {
    await page.goto(IP_CHECK_URL, { waitUntil: 'load', timeout: 10000 });
    return await page.$eval('body', (el) => el.innerText.trim());
  } catch {
    return 'unknown';
  }
};

const visitUrl = async (page, url, ip) => {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, VISIT_DURATION * 1000));
    logger.success(`[${ip}] Visited: ${url}`);
    return true;
  } catch (err) {
    logger.warn(`[${ip}] Failed: ${url} - ${err.message}`);
    return false;
  }
};

const runBot = async ({ urls, port, useTor }) => {
  let browser;
  try {
    browser = await createBrowser(port, useTor);
    const page = await browser.newPage();
    page.setDefaultTimeout(PAGE_TIMEOUT * 1000);

    // Handle page crashes
    page.on('error', (err) => logger.warn(`Page error: ${err.message}`));

    const ip = await getIP(page);
    logger.info(`Bot started with IP: ${ip} (port ${port}${useTor ? ' via Tor' : ''})`);

    for (const url of urls) {
      await visitUrl(page, url, ip);
    }

    await page.close();
    return true;
  } catch (err) {
    logger.error(`Bot failed: ${err.message}`);
    // If Tor proxy failed, it might work without it
    if (useTor && err.message.includes('net::')) {
      logger.info('Retrying without Tor proxy...');
      return runBot({ urls, port, useTor: false });
    }
    return false;
  } finally {
    if (browser) {
      try { await browser.close(); } catch {}
    }
  }
};

module.exports = { runBot, getIP };
