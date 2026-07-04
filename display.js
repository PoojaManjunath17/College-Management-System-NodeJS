const db = require("./dbcollege");

db.query("SELECT * FROM faculty", (err, result) => {
    if (err) throw err;

    console.log("\n========= FACULTY =========");
    console.table(result);

    db.query("SELECT * FROM library", (err, result) => {
        if (err) throw err;

        console.log("\n========= LIBRARY =========");
        console.table(result);

        db.query("SELECT * FROM marks", (err, result) => {
            if (err) throw err;

            console.log("\n========= MARKS =========");
            console.table(result);

            db.end();
        });
    });
});