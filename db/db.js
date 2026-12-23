// Get the client
const mysql = require("mysql2");

// Create the connection to database
const connection = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.USER,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: 3306,
  allowPublicKeyRetrieval: true,
});

connection.connect((err) => {
  if (err) {
    console.log("Database Connection Error:", err.message);
  } else {
    console.log("Database Connected Successfully!");
  }
});



module.exports=connection

