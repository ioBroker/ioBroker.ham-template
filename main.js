'use strict';

const startHam = require('iobroker.ham');
const { common } = require('./io-package.json');

startHam({
    name: common.name,
    // for adapters with the mode "schedule": time in ms until the adapter stops
    // exitAfter: 10000,
});
