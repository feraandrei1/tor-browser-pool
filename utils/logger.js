const chalk = require('chalk');
const { DEBUG } = require('./constants');

const time = () => new Date().toLocaleTimeString();

const info = (msg) => console.log(`${chalk.blue.inverse(` [${time()}] INFO  `)} ${msg}`);
const success = (msg) => console.log(`${chalk.green.inverse(` [${time()}] OK    `)} ${chalk.green(msg)}`);
const warn = (msg) => console.log(`${chalk.yellow.inverse(` [${time()}] WARN  `)} ${chalk.yellow(msg)}`);
const error = (msg) => console.log(`${chalk.red.inverse(` [${time()}] ERROR `)} ${chalk.red(msg)}`);
const debug = (msg) => DEBUG && console.log(`${chalk.gray.inverse(` [${time()}] DEBUG `)} ${chalk.gray(msg)}`);

module.exports = { info, success, warn, error, debug };
