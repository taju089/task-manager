const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth")

const authController = require("../controllers/authController");

router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.get("/", auth, authController.getUsers);

module.exports = router;