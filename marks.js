const db = require("./dbcollege");

const sql = `
INSERT INTO marks(StudentName,English,Maths,Science)
VALUES
('Pooja',90,95,92),
('Rahul',85,80,88),
('Anjali',91,94,90);
`;

db.query(sql, (err) => {
    if (err) throw err;
    console.log("Marks inserted successfully");
    db.end();
});