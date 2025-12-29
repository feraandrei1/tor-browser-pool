const puppeteer = require('puppeteer-extra');
const stealth = require('puppeteer-extra-plugin-stealth');
const fs = require('fs');

puppeteer.use(stealth());
process.setMaxListeners(Infinity);

const isDocker = fs.existsSync('/.dockerenv');

const createBrowser = async (proxyPort, useTor = true) => {
  const args = ['--no-sandbox', '--disable-setuid-sandbox'];

  if (useTor && proxyPort) {
    args.push(`--proxy-server=socks5://127.0.0.1:${proxyPort}`);
  }

  const browser = await puppeteer.launch({
    args,
    headless: 'new',
    executablePath: isDocker ? '/usr/bin/chromium-browser' : undefined,
  });

  return browser;
};

module.exports = { createBrowser };
