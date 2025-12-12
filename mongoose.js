const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
    .then(() => console.log("Mongodb Connected"))
    .catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    grade: String
});

const Student = mongoose.model("Student", studentSchema);
async function createStudent() {
const newStudent = new Student({
    name: "Shiff aaleem",
    age: 20,
    grade: "A"
});

const result = await newStudent.save();
console.log("Student Saved:", result);
}
createStudent();
