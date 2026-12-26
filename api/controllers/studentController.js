const Student = require('../models/Student')

const addStudent = () => {
    try{
        console.log('add')
    } catch(error) {
        console.log('err')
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