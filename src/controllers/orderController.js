const OrderService = require('../services/orderService');

const OrderController = {

    // ===============================
    // GET ALL
    // ===============================
    getAll: async (req, res) => {

        try {

            const filters = {
                trash: req.query.trash,
                status: req.query.status
            };

            const orders = await OrderService.getAll(filters);

            res.json({
                success: true,
                data: orders
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        }
    },

    // ===============================
    // GET BY ID
    // ===============================
    getById: async (req, res) => {

        try {

            const order = await OrderService.getById(req.params.id);

            if (!order) {
                return res.status(404).json({
                    message: "Order not found"
                });
            }

            res.json({
                success: true,
                data: order
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        }
    },

    // ===============================
    // CREATE ORDER
    // ===============================
    create: async (req, res) => {

        try {

            const { order, details } = req.body;

            const orderId = await OrderService.create(order, details);

            res.status(201).json({
                success: true,
                order_id: orderId
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        };
    },

    // ===============================
    // UPDATE ORDER
    // ===============================
    update: async (req, res) => {

        try {

            await OrderService.update(req.params.id, req.body);

            res.json({
                success: true,
                message: "Order updated"
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        }
    },

    // ===============================
    // UPDATE STATUS
    // ===============================
    updateStatus: async (req, res) => {

        try {

            await OrderService.updateStatus(
                req.params.id,
                req.body.status
            );

            res.json({
                success: true,
                message: "Order status updated"
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        }
    },

    // ===============================
    // DELETE
    // ===============================
    delete: async (req, res) => {

        try {

            await OrderService.delete(req.params.id);

            res.json({
                success: true,
                message: "Order deleted"
            });

        } catch (err) {

            res.status(500).json({ error: err.message });

        }
    }

};

module.exports = OrderController;