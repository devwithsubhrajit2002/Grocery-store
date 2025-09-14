const express = require('express');
const { register, login, auth } = require('../controllers/userController');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);

module.exports = router;
