const { execAsync } = require('../utils/childProcessWrapper');
const { logger } = require('../utils');
const os = require('os');
const fs = require('fs');

const isMac = os.platform() === 'darwin';
const isDocker = fs.existsSync('/.dockerenv');

// Tor paths differ by platform
const TOR_CONFIG = isDocker ? '/etc/tor/torrc' :
                   isMac ? '/opt/homebrew/etc/tor/torrc' : '/etc/tor/torrc';
const TOR_BIN = isDocker ? '/usr/bin/tor' :
                isMac ? '/opt/homebrew/bin/tor' : '/usr/bin/tor';

const writeTorConfig = async (startPort, count) => {
  try {
    logger.info('Configuring Tor proxies...');

    let config = '';
    for (let i = 0; i < count; i++) {
      config += `SocksPort ${startPort + i}\n`;
    }

    fs.writeFileSync(TOR_CONFIG, config);
    logger.success(`Configured ${count} Tor ports (${startPort}-${startPort + count - 1})`);
  } catch (err) {
    logger.warn(`Could not write Tor config: ${err.message}`);
    logger.info('Continuing without Tor (using direct connection)');
  }
};

const startTor = async () => {
  await stopTor();

  try {
    logger.info('Starting Tor...');
    await execAsync(`${TOR_BIN} --RunAsDaemon 1`);
    // Give Tor time to establish circuits
    logger.info('Waiting for Tor circuits (10s)...');
    await new Promise(r => setTimeout(r, 10000));
    logger.success('Tor started');
    return true;
  } catch (err) {
    logger.warn(`Could not start Tor: ${err.message}`);
    logger.info('Install Tor: brew install tor (macOS) or apt install tor (Linux)');
    return false;
  }
};

const stopTor = async () => {
  try {
    await execAsync('pkill -9 -f "tor" 2>/dev/null || true');
  } catch {
    // Tor wasn't running
  }
};

module.exports = { writeTorConfig, startTor, stopTor };
