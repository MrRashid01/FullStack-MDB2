const express = require('express');
const router = express.Router(); // corrected line
const students = require('../controllers/student.controller.js');

// Create a new Student
router.post('/', students.create);

// Retrieve all Students
router.get('/', students.findAll);

// Retrieve a single Student with studentId
router.get('/:studentId', students.findOne);

// Update a Student with studentId
router.put('/:studentId', students.update);

// Delete a Student with studentId
router.delete('/:studentId', students.delete);

module.exports = router;
