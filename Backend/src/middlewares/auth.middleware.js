const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  try {
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    } else {
      try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findOne({
          _id: decode.id,
        });
        if (!user) {
          return res.status(401).json({
            message: "Unauthorized",
          });
        } else {
          req.user = user;
          next();
        }
      } catch (error) {
        return res.json({ message: error.message });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const optionalAuthMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return next();
    } else {
      try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findOne({
          _id: decode.id,
        });
        if (!user) {
          return next();
        } else {
          req.user = user;
          return next();
        }
      } catch (error) {
        return next();
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { authMiddleware, optionalAuthMiddleware };
