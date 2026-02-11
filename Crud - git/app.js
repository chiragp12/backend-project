const express = require('express');
const mySqlPool = require('./config/db');
const routes = require('./routing/routes');
const path = require("path");


const cors = require('cors');

const app = express();
const port = 8000;
const { loginUser } = require("./controllers/authController")
// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// ================= ROUTES =================
app.use('/api/v2/student', routes);

app.post("/api/auth/login", loginUser);


// FIRST PAGE
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// ================= LOGIN =================

// ================= STATIC FILES (LAST) =================
app.use(express.static(path.join(__dirname, "public")));

// ================= SERVER =================
const startServer = async () => {
  try {
    await mySqlPool.query("SELECT 1");
    console.log("DB connected");

    app.listen(port, () => {
      console.log(`The server is running on port ${port}`);
    });

  } catch (error) {
    console.error("DB not connected:", error);
    process.exit(1); 
  }
};

startServer();
