
const express = require("express");

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Arun", email: "arun@gmail.com" },
    { id: 2, name: "Kumar", email: "kumar@gmail.com" }
];

app.get("/", (req, res) => {
    res.send("Student Management REST API is Running!");
});

app.get("/api/students", (req, res) => {
    res.status(200).json(students);
});

app.get("/api/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
});

app.post("/api/students", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        email
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

app.put("/api/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    student.name = name;
    student.email = email;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});

app.delete("/api/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    students = students.filter(s => s.id !== Number(req.params.id));

    res.status(200).json({ message: "Student deleted successfully" });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
