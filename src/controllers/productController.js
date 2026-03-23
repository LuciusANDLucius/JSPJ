const ProductService = require('../services/productService');

const ProductController = {
    getAll: async (req, res) => {

        try {
            const products = await ProductService.getAll(req.query);
            res.json(products); // trả về mảng nhiều sản phẩm
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getById: async (req, res) => {
        try {
            const product = await ProductService.getById(req.params.id);
            if (!product.length) return res.status(404).json({ message: 'Product not found' });
            res.json(product[0]);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    create: async (req, res) => {
        try {
            const result = await ProductService.create(req.body);
            res.status(201).json({ id: result.insertId, ...req.body });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    update: async (req, res) => {
        try {
            await ProductService.update(req.params.id, req.body);
            res.json({ id: req.params.id, ...req.body });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: async (req, res) => {
        try {
            await ProductService.delete(req.params.id);
            res.json({ message: 'Product deleted' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    // NEW PRODUCTS
    getNewProducts: async (req, res) => {
        try {
            const products = await ProductService.getNewProducts(req.query.limit);
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // BEST SELLER
    getBestSeller: async (req, res) => {
    
        try {
            const products = await ProductService.getBestSeller(req.query.limit);
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // RELATED PRODUCTS
    getRelated: async (req, res) => {
        try {
            const products = await ProductService.getRelatedProducts(req.params.id, req.query.limit);
            res.json(products);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
};

module.exports = ProductController;