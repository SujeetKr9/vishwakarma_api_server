var mysql = require('mysql');
var env = require('dotenv').config();

// var con = mysql.createPool({
//   connectionLimit: 10,
//   host: 'localhost',
//   user: 'root',
//   password: '',
//   database: 'namdevsa_db',
//   timezone: "IST"
// })

var con = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'vishwakarma_user',
  password: 'Vishwakarma@7890#$',
  database: 'vishwakarma_db',
  timezone: "IST"
})

con.getConnection((err, connection) => {
  if (err) {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      console.error('Database connection was closed.')
    }
    if (err.code === 'ER_CON_COUNT_ERROR') {
      console.error('Database has too many connections.')
    }
    if (err.code === 'ECONNREFUSED') {
      console.error('Database connection was refused.')
    }
  }
  if (connection) {
    console.log("Database Connected");
    connection.release();
  } else {
    console.log("Database Connection Failed !");
  }
  return
})
module.exports = con;

