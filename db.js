import knexLib from 'knex';
import config from './knexfile.js';
const env = process.env.NODE_ENV || 'development';
const db = knexLib(config[env]);
export default db;
