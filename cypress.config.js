const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
    defaultCommandTimeout: 14000,
    env: {
      hideCredentials: true,
    },
    experimentalRunAllSpecs: true,
    screenshotOnRunFailure: false,
  
  },  
  fixturesFolder: false,
  video: true,
  screenshotsFolder: false,
  chromeWebSecurity: false
});