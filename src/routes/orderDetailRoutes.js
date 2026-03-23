const express = require('express');
const router = express.Router();

const orderDetailController = require('../controllers/orderDetailController');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


// =======================
// ADMIN + USER
// =======================

// lấy tất cả order detail
router.get('/', authMiddleware, orderDetailController.getAll);

// lấy chi tiết theo order_id (quan trọng cho frontend)
router.get('/order/:order_id', authMiddleware, orderDetailController.getByOrderId);

// lấy theo id
router.get('/:id', authMiddleware, orderDetailController.getById);


// =======================
// ADMIN ONLY
// =======================

// tạo order detail
router.post('/', authMiddleware, adminMiddleware, orderDetailController.create);

// cập nhật
router.put('/:id', authMiddleware, adminMiddleware, orderDetailController.update);

// xóa
router.delete('/:id', authMiddleware, adminMiddleware, orderDetailController.delete);


module.exports = router;