const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


// ===============================
// REGISTER / LOGIN
// ===============================

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);


// ===============================
// PROFILE
// ===============================

// user xem profile của mình
router.get('/me', authMiddleware, AuthController.me);

// admin xem profile user khác
router.get('/profile/:id', authMiddleware, adminMiddleware, AuthController.profile);


// ===============================
// UPDATE PROFILE
// ===============================

router.put('/profile', authMiddleware, AuthController.updateProfile);


// ===============================
// CHANGE PASSWORD
// ===============================

router.put('/change-password', authMiddleware, AuthController.changePassword);


module.exports = router;