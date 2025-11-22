module.exports = {
  host: '0.0.0.0',
  port: 1337,
  app: {
    keys: process.env.APP_KEYS || ['yourAppKey1', 'yourAppKey2'],
  },
};
