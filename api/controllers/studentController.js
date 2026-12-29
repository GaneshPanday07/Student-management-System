const Student = require("../models/Student");

const addStudent = async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const student = new Student(req.body);

    await student.save();

    console.log("Student Saved:", student);

    res.status(201).json({
      success: true,
      message: "Student Added Successfully!",
      student,
    });
  } catch (error) {
    console.log("Add Student Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      total: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addStudent,
  getAllStudents,
};
