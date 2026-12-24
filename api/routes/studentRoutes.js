const express = require('express')
const route = express.Router();
const studentController = require('../controllers/studentController')

route.get('/add/student', (req, res) => {
    studentController.addStudent(req, res)
})

model.export = route 