const mySqlPool = require('../config/db');
const bcrypt = require("bcrypt");
const jwt= require("jsonwebtoken");
const JWT_SECRET="chirag@1234";





const loginUser = async (req, res) => {
  const { email, password } = req.body || {};   // ✅ safe destructuring
  
  console.log(req.body);
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  try {
   const [rows] = await mySqlPool.query(
      "SELECT name, email, password FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    // user not found
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = rows[0];

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // create JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log(token);
    // ✅ send ONE response only
    return res.status(200).json({
      success: true,
      message: "User login successfully",
      token,
      redirect: "/dashboard.html",   // 👈 frontend will redirect
      user: {
        id: user.id,
        name:user.name,
        email: user.email

      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};



module.exports = { loginUser }; 