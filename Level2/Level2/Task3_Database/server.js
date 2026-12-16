
const express = require("express");
const db = require("./db");
require("dotenv").config();

const app = express();

app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.json({
        message: "Database API Running Successfully"
    });
});

// Get all students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(results);
    });
});

// Get student by ID
app.get("/students/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM students WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json(results[0]);
        }
    );
});

// Add student
app.post("/students", (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {
        return res.status(400).json({
            message: "Name, email and age are required"
        });
    }

    db.query(
        "INSERT INTO students (name, email, age) VALUES (?, ?, ?)",
        [name, email, age],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(201).json({
                message: "Student added successfully",
                id: result.insertId
            });
        }
    );
});

// Update student
app.put("/students/:id", (req, res) => {
    const { name, email, age } = req.body;
    const id = req.params.id;

    if (!name || !email || age === undefined) {
        return res.status(400).json({
            message: "Name, email and age are required"
        });
    }

    db.query(
        "UPDATE students SET name = ?, email = ?, age = ? WHERE id = ?",
        [name, email, age, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student updated successfully"
            });
        }
    );
});

// Delete student
app.delete("/students/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student deleted successfully"
            });
        }
    );
});

// Start server
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
