'use strict';

const assert = require('node:assert');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { tests } = require('@iobroker/testing');

tests.integration(path.join(__dirname, '..'), {
    // the adapter ends itself if `exitAfter` is used
    allowedExitCodes: [0, 11],
    defineAdditionalTests({ suite }) {
        suite('Default settings', getHarness => {
            it('Creates the states of the plugin', async function () {
                this.timeout(60000);
                const harness = getHarness();
                await harness.startAdapterAndWait();
                // replace this ID by a state of your plugin
                const id = `${harness.adapterName}.0.Winter.Winter.Contact-Sensor-State`;
                let state;
                for (let i = 0; i < 80 && !state; i++) {
                    await delay(250);
                    state = await harness.states.getStateAsync(id);
                }
                assert.ok(state, `${id} does not exist`);
            });
        });
    },
});
