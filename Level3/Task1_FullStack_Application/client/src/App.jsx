
function App() {
    const [students, setStudents] = React.useState([]);
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [course, setCourse] = React.useState("");
    const [age, setAge] = React.useState("");
    const [editId, setEditId] = React.useState(null);

    async function loadStudents() {
        const response = await fetch("http://localhost:5000/api/students");
        const data = await response.json();
        setStudents(data);
    }

    async function saveStudent(event) {
        event.preventDefault();

        const url = editId
            ? `http://localhost:5000/api/students/${editId}`
            : "http://localhost:5000/api/students";

        const response = await fetch(url, {
            method: editId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                course,
                age: Number(age)
            })
        });

        if (response.ok) {
            alert(editId ? "Student Updated Successfully!" : "Student Added Successfully!");

            setName("");
            setEmail("");
            setCourse("");
            setAge("");
            setEditId(null);

            loadStudents();
        } else {
            alert("Operation failed. Please check the details.");
        }
    }

    function editStudent(student) {
        setEditId(student._id);
        setName(student.name);
        setEmail(student.email);
        setCourse(student.course);
        setAge(student.age);
    }

    async function deleteStudent(id) {
        if (!confirm("Are you sure you want to delete this student?")) {
            return;
        }

        const response = await fetch(
            `http://localhost:5000/api/students/${id}`,
            { method: "DELETE" }
        );

        if (response.ok) {
            alert("Student Deleted Successfully!");
            loadStudents();
        } else {
            alert("Unable to delete student");
        }
    }

    React.useEffect(() => {
        loadStudents();
    }, []);

    return (
        <div className="container">
            <h1>Codveda Student Management</h1>

            <h2>{editId ? "Edit Student" : "Register Student"}</h2>

            <form onSubmit={saveStudent}>
                <input
                    placeholder="Student Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <input
                    placeholder="Course"
                    value={course}
                    onChange={e => setCourse(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={e => setAge(e.target.value)}
                    required
                />

                <button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </button>

                {editId && (
                    <button type="button" onClick={() => {
                        setEditId(null);
                        setName("");
                        setEmail("");
                        setCourse("");
                        setAge("");
                    }}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>Student List</h2>

            {students.map(student => (
                <div key={student._id}>
                    <p>
                        {student.name} | {student.email} |
                        {student.course} | {student.age}
                    </p>

                    <button onClick={() => editStudent(student)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(student._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
