const Student = require('../models/Student')

const addStudent = () => {
    try{
        console.log('add')
    } catch(error) {
        console.log('err')
    }
}

module.exports = {
  addStudent,
};