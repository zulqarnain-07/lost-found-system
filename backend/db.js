const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "zack1000.",
    database: "lostnfound"
});

connection.connect((err) => {
    if (err) {
        console.error("DB connection failed:", err);
    } else {
        console.log("Connected to MySQL ✅");
    }
});

module.exports = connection;