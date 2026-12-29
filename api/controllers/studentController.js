const Student = require('../models/Student')

const addStudent = async() => {
  try{
    let student = new Student(req.body)
    await student.save()
    cosnole.log(student)
  } catch(error) {
    console.log(error)

  }
}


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