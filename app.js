'use strict';

const Homey = require('homey');

class FourHeatApp extends Homey.App {
  async onInit() {
    this.log(`4HEAT Pellet Stove app v${this.homey.manifest.version} (nl.kefje00.4heat) gestart`);

    process.on('unhandledRejection', (reason) => {
      this.error('[DIAGNOSTIC] Unhandled Rejection:', reason);
    });

    process.on('uncaughtException', (err) => {
      this.error('[DIAGNOSTIC] Uncaught Exception:', err);
    });
  }

  isDebugEnabled() {
    try {
      return this.homey.settings.get('debug_logging') === true;
    } catch (err) {
      return false;
    }
  }

  debugLog(...args) {
    if (this.isDebugEnabled()) {
      this.log('[DEBUG]', ...args);
    }
  }
}

module.exports = FourHeatApp;