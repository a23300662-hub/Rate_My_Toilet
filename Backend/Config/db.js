const mysql = require('mysql2/promise');
require('dotenv').config();

// Pool: grupo de conexiones a MySQL que se reutilizan.
// Los datos de conexión vienen del .env
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});

module.exports = db;
