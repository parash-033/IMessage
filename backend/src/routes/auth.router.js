const express = require('express');
const { checkAuth } = require('../controllers/auth.controller.js');
const { protectRoute } = require('../middleware/auth.middleware.js');

const router = express.Router();

router.get("/check", protectRoute, checkAuth);

module.exports = router;
