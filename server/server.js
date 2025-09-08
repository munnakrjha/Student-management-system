import express from 'express';
import mysql from 'mysql';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud"
});

// Get all students
app.get('/', (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, result) => {
        if (err) return res.json({ Message: "Error inside server" });
        return res.json(result);
    });
});

// Create student
app.post('/student', (req, res) => {
    const sql = "INSERT INTO student (`Name`,`Email`,`Course`,`Marks`) VALUES (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.course,
        req.body.marks
    ];
    db.query(sql, [values], (err, result) => {
        if (err) return res.json(err);
        return res.json(result);
    });
});

// Get student by ID
app.get('/read/:id', (req, res) => {
    const sql = "SELECT * FROM student WHERE ID = ?";
    const id = req.params.id;
    db.query(sql, [id], (err, result) => {
        if (err) return res.json({ Message: "Error inside server" });
        return res.json(result[0]); 
    });
});

// Update student by ID
app.put('/update/:id', (req, res) => {
    const sql = "UPDATE student SET `Name`=?, `Email`=?, `Course`=?, `Marks`=? WHERE ID=?";
    const id = req.params.id;
    db.query(
        sql,
        [req.body.name, req.body.email, req.body.course, req.body.marks, id],
        (err, result) => {
            if (err) return res.json({ Message: "Error inside server" });
            return res.json(result);
        }
    );
});
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM student WHERE ID = ?";
  const id = req.params.id;

  db.query(sql, [id], (err, result) => {
    if (err) return res.json({ Error: err });
    return res.json({ message: "Student deleted successfully" });
  });
});


app.listen(8081, () => {
    console.log("Server running on port 8081");
});
