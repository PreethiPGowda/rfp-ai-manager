"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const pg_1 = require("pg");
const env_1 = require("../config/env");
if (!env_1.config.databaseUrl) {
    console.error('DATABASE_URL is not set. Postgres connection may fail.');
}
exports.pool = new pg_1.Pool({
    connectionString: env_1.config.databaseUrl,
});
