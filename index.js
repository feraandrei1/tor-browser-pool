const tor = require('./services/tor.service');
const { runBot } = require('./services/browser.service');
const { logger, readUrls } = require('./utils');
const { START_PORT, BATCH_COUNT, TOTAL_VISITS, URLS_FILE } = require('./utils/constants');

async function main() {
  try {
    const urls = readUrls(URLS_FILE);
    logger.info(`Loaded ${urls.length} URLs from ${URLS_FILE}`);
    logger.info(`Config: ${BATCH_COUNT} parallel bots, ${TOTAL_VISITS} total visits`);

    // Setup Tor
    await tor.writeTorConfig(START_PORT, BATCH_COUNT);
    const torAvailable = await tor.startTor();

    if (!torAvailable) {
      logger.warn('Running without Tor - all bots will use your real IP');
    }

    const batches = Math.ceil(TOTAL_VISITS / BATCH_COUNT);

    for (let batch = 0; batch < batches; batch++) {
      logger.info(`\n--- Batch ${batch + 1}/${batches} ---`);

      // Restart Tor each batch for new IPs
      if (torAvailable && batch > 0) {
        await tor.startTor();
      }

      const bots = [];
      for (let i = 0; i < BATCH_COUNT; i++) {
        const port = START_PORT + i;
        bots.push(runBot({ urls, port, useTor: torAvailable }));
      }

      const results = await Promise.allSettled(bots);
      const success = results.filter((r) => r.status === 'fulfilled' && r.value).length;
      logger.info(`Batch complete: ${success}/${BATCH_COUNT} bots succeeded`);
    }

    await tor.stopTor();
    logger.success('All visits completed');
  } catch (err) {
    logger.error(`Fatal error: ${err.message}`);
  }
}

main();
