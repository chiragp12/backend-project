const mysql = require('mysql2/promise');

const mySqlPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '12345',
  database: 'DataRecord',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = mySqlPool;  // ✅ already promise-based
