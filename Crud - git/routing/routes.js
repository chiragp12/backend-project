const express = require("express");
const router = express.Router();

const {
  getStudents,
  getStudentsById,
  CreateStudentData,
  updateData,
  deleteData,
  

} = require("../controllers/studentController");

// ✅ all handlers are functions now
router.get('/list', getStudents);
router.get('/api/users/:id', getStudentsById);
router.put('/:id', updateData);
router.delete('/:id', deleteData);





router.post('/create', CreateStudentData);


module.exports = router;
