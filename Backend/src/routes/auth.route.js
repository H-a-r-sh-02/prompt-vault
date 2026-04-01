const router = require("express").Router();
const authController = require("../controllers/auth.controller");

/* ROUTES: Register, Login, logout */

router.post("/register", authController.registerUser); /* ✅ */

router.post("/login", authController.loginUser); /* ✅ */

router.get("/logout", authController.logoutUser);

module.exports = router;
