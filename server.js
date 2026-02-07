const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Temporary student storage
let students = [];

// Home page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Add new student
app.post("/add-student", (req, res) => {
  const { id, name, course } = req.body;

  students.push({ id, name, course });
  res.redirect("/");
});

// Delete student
app.post("/delete-student", (req, res) => {
  const { id } = req.body;
  students = students.filter(student => student.id !== id);
  res.redirect("/");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
