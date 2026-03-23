const express = require('express');
const router = express.Router();

const linkController = require('../controllers/linkController');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


// =======================
// ADMIN ONLY
// =======================

// lấy tất cả link
router.get('/', authMiddleware, adminMiddleware, linkController.getAll);

// lấy link theo id
router.get('/:id', authMiddleware, adminMiddleware, linkController.getById);

// tạo link
router.post('/', authMiddleware, adminMiddleware, linkController.create);

// cập nhật link
router.put('/:id', authMiddleware, adminMiddleware, linkController.update);

// xóa link
router.delete('/:id', authMiddleware, adminMiddleware, linkController.delete);


module.exports = router;