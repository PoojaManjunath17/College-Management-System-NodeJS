const db = require("./dbcollege");

db.query("DELETE FROM faculty WHERE FacultyID=1", (err) => {
    if (err) throw err;

    console.log("Faculty Deleted");

    db.query("DELETE FROM library WHERE LID=101", (err) => {
        if (err) throw err;

        console.log("Library Deleted");

        db.query("DELETE FROM marks WHERE StudentID=1", (err) => {
            if (err) throw err;

            console.log("Marks Deleted");

            db.end();
        });
    });
});