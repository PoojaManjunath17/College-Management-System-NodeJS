const db = require("./dbcollege");

const sql = `
INSERT INTO library
VALUES
(101,'Central Library'),
(102,'Digital Library'),
(103,'Reference Library');
`;

db.query(sql, (err) => {
    if (err) throw err;
    console.log("Library inserted successfully");
    db.end();
});