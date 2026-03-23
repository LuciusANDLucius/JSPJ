const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');


// ===============================
// PUBLIC API
// ===============================

// Lấy tất cả sản phẩm + filter + pagination
router.get('/', productController.getAll);

// Sản phẩm mới
router.get('/new', productController.getNewProducts);

// Sản phẩm bán chạy
router.get('/bestseller', productController.getBestSeller);

// Sản phẩm liên quan
router.get('/related/:id', productController.getRelated);

// Lấy sản phẩm theo id
router.get('/:id', productController.getById);


// ===============================
// ADMIN API
// ===============================

// Thêm sản phẩm
router.post('/', authMiddleware, adminMiddleware, productController.create);

// Cập nhật sản phẩm
router.put('/:id', authMiddleware, adminMiddleware, productController.update);

// Xóa sản phẩm (soft delete)
router.delete('/:id', authMiddleware, adminMiddleware, productController.delete);


module.exports = router;