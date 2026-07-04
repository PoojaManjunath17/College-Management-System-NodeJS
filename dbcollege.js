const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Pooja@2005",
    database: "college_db"
});

connection.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Database Connected Successfully");
    }
});

module.exports = connection;