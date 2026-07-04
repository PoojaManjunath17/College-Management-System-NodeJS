const db = require("./dbcollege");

db.query("SELECT FacultyName,Subject FROM faculty", (err, result) => {
    if (err) throw err;

    console.log("\n====== FACULTY ======");
    console.table(result);

    db.query("SELECT LibraryName FROM library", (err, result) => {
        if (err) throw err;

        console.log("\n====== LIBRARY ======");
        console.table(result);

        db.query("SELECT StudentName,English FROM marks", (err, result) => {
            if (err) throw err;

            console.log("\n====== MARKS ======");
            console.table(result);

            db.end();
        });
    });
});