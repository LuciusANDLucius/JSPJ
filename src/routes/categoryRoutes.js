const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


// =======================
// PUBLIC API
// =======================

// lấy tất cả category
router.get('/', categoryController.getAll);

// lấy category theo id
router.get('/:id', categoryController.getById);


// =======================
// ADMIN API
// =======================

// tạo category
router.post('/', authMiddleware, adminMiddleware, categoryController.create);

// cập nhật category
router.put('/:id', authMiddleware, adminMiddleware, categoryController.update);

// xóa category
router.delete('/:id', authMiddleware, adminMiddleware, categoryController.delete);


module.exports = router;