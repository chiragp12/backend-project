const mySqlPool = require('../config/db');
const bcrypt = require("bcrypt");




// ================= GET ALL =================
const getStudents = async (req, res) => {
  try {
    const [rows] = await mySqlPool.query("SELECT * FROM users");

    if (rows.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No student records found"
      });
    }

    res.status(200).send({
      success: true,
      message: "All student records",
      totalStudents: rows.length,   // ✅ FIXED
      data: rows,
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get all students API",
      error: error.message,
    });
  }
};

// ================= GET BY ID =================
const getStudentsById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).send({
      success: false,
      message: "Invalid or missing student ID",
    });
  }

  try {
    const [rows] = await mySqlPool.query(
      "SELECT * FROM users WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No student found with this ID",
      });
    }

    res.status(200).send({
      success: true,
      studentDetails: rows[0],
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// ================= CREATE =================
const CreateStudentData = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password || !age) {
      return res.status(400).send({
        success: false,
        message: "Please provide all fields",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await mySqlPool.query(
      "INSERT INTO users (name, email, password, age) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, age]   // ✅ FIXED
    );

    if (!result) {
      return res.status(500).send({
        success: false,
        message: "Error in insert query",
      });
    }

    res.status(201).send({
      success: true,
      message: "New student record created",
      redirect: "/login.html"
    });

  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in create student API",
      error: error.message,
    });
  }
};

// ================= UPDATE =================
const updateData = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  // ✅ validation
  if (!id || !name || !email) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
    });
  }

  try {
    const [result] = await mySqlPool.query(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name, email, id]
    );

    // ✅ not found
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    // ✅ success
    res.status(200).json({
      success: true,
      message: "Student updated successfully",
    });

  } catch (error) {
    console.error("Update error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


// ================= DELETE =================
const deleteData = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "ID not found",
    });
  }

  try {
    const [result] = await mySqlPool.query(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {   // ✅ FIXED
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};




module.exports = {
  getStudents,
  getStudentsById,
  CreateStudentData,
  updateData,
  deleteData,
 
};
