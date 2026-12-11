const mysql = require('mysql2/promise');
require('dotenv').config();

function dbConfig() {
  return {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'skd_cms',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'skd_india_cms',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Return dates as strings (delivery_date) — the API formats them.
    dateStrings: true,
  };
}

const pool = mysql.createPool(dbConfig());

async function ping() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
    return true;
  } finally {
    conn.release();
  }
}

module.exports = { pool, ping, dbConfig };
