const express = require("express");

const {
  register,
  login,
  refreshToken,
  logout,
} = require("../controllers/authController");
const {
  registerValidator,
  loginValidator,
  refreshValidator,
} = require("../validators/authValidators");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post("/register", registerValidator, validateRequest, register);
router.post("/login", loginValidator, validateRequest, login);
router.post("/refresh-token", refreshValidator, validateRequest, refreshToken);
router.post("/logout", logout);

module.exports = router;
