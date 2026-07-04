const db = require("./dbcollege");

const sql = `
INSERT INTO faculty(FacultyName, Subject, Experience)
VALUES
('Dr. A.P.J. Abdul Kalam','Computer Science','15 Years'),
('Prof. Andrew Ng','Artificial Intelligence','20 Years'),
('Prof. Nandan Nilekani','Database Management','18 Years');
`;

db.query(sql, (err) => {
    if (err) throw err;
    console.log("Faculty inserted successfully");
    db.end();
});