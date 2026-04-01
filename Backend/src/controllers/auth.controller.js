const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  const { userName, email, password } = req.body;
  try {
    const isUser = await userModel.findOne({ userName });
    if (isUser) {
      return res.status(409).json({
        message: "User already exists!",
      });
    } else {
      const user = await userModel.create({
        userName,
        email,
        password: await bcrypt.hash(password, 10),
      });

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.cookie("token", token);
      res.status(201).json({
        message: "User Created Successfully!",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function loginUser(req, res) {  
  const { userName, password } = req.body;
  try {
    const user = await userModel.findOne({ userName });
    const hashedPassword = await bcrypt.compare(password, user.password);

    if (!user) {
      return res.status(404).json({
        message: "User does not exist!",
      });
    } else if (!hashedPassword) {
      return res.status(401).json({
        message: "Incorrect Password!",
      });
    } else {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.cookie("token", token);
      res.status(200).json({
        message: "User Logged In Successfully!",
      }); 
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function logoutUser(req, res) {
  try {
    res.clearCookie("token");
    res.status(200).json({
      message: "User Logged Out Successfully!",
    });
  } catch (error) {
    res.status(500).json({ message: `Error logging out user ${error.message}` });
  }
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser
}