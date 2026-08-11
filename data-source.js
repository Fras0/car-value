const { DataSource } = require('typeorm');
const dbConfig = require('./ormconfig.js');

module.exports = new DataSource({
  ...dbConfig,
  migrations: ['src/migrations/*.js'],
});