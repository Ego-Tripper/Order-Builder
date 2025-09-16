const { Pool } = require('pg');

// Настройка базы данных
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'practika',
    password: 'root',
    port: 5432,
    
});
const connectionString = `postgresql://${pool.user}:${pool.password}@${pool.host}:${pool.port}/${pool.database}`;

module.exports = { pool, connectionString };
