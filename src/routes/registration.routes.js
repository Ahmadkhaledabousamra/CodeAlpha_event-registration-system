const express = require("express");
const router = express.Router();
const regController = require("../controllers/registration.controller");

router.post("/", regController.register);
router.get("/user/:user_id", regController.getUserRegs);
router.put("/cancel/:id", regController.cancel);

module.exports = router;