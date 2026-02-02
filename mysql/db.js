const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "crud_db",
  connectionLimit: 10
});

module.exports = pool;
