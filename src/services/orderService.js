const db = require('../config/db');

const OrderService = {

    // ===============================
    // GET ALL ORDERS
    // ===============================
    getAll: async (filters) => {

        let query = `SELECT * FROM db_orders WHERE 1=1`;
        let params = [];

        if (filters.trash !== undefined) {
            query += ` AND trash = ?`;
            params.push(filters.trash);
        }

        if (filters.status !== undefined) {
            query += ` AND status = ?`;
            params.push(filters.status);
        }

        query += ` ORDER BY created_at DESC`;

        const [rows] = await db.query(query, params);
        return rows;
    },

    // ===============================
    // GET ORDER BY ID
    // ===============================
    getById: async (id) => {

        const [orders] = await db.query(
            `SELECT * FROM db_orders WHERE order_id = ?`,
            [id]
        );

        if (!orders.length) return null;

        const [details] = await db.query(
            `SELECT * FROM db_order_details WHERE order_id = ?`,
            [id]
        );

        return {
            ...orders[0],
            details
        };
    },

    // ===============================
    // CREATE ORDER + DETAILS
    // ===============================
    create: async (order, details) => {

        const conn = await db.getConnection();
        console.log('abc');
        try {

            await conn.beginTransaction();

            const [result] = await conn.query(
                `INSERT INTO db_orders 
                (user_id, customer_name, address, phone, email, total, note, status, trash)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    order.user_id,
                    order.customer_name,
                    order.address,
                    order.phone,
                    order.email,
                    order.total,
                    order.note || '',
                    order.status || 0,
                    0
                ]
            );
            console.log(result);
            const orderId = result.insertId;

            if (details && details.length > 0) {

                for (const item of details) {

                    await conn.query(
                        `INSERT INTO db_order_details
                        (order_id, product_id, product_name, product_image, price, quantity)
                        VALUES (?, ?, ?, ?, ?, ?)`,
                        [
                            orderId,
                            item.product_id,
                            item.product_name,
                            item.product_image,
                            item.price,
                            item.quantity
                        ]
                    );

                }

            }

            await conn.commit();

            return orderId;

        } catch (err) {

            await conn.rollback();
            throw err;

        } finally {

            conn.release();

        }
    },

    // ===============================
    // UPDATE ORDER
    // ===============================
    update: async (id, data) => {

        const fields = [];
        const values = [];

        for (const key in data) {
            fields.push(`${key} = ?`);
            values.push(data[key]);
        }

        values.push(id);

        const query = `UPDATE db_orders SET ${fields.join(', ')} WHERE order_id = ?`;

        await db.query(query, values);
    },

    // ===============================
    // UPDATE STATUS
    // ===============================
    updateStatus: async (id, status) => {

        await db.query(
            `UPDATE db_orders SET status = ? WHERE order_id = ?`,
            [status, id]
        );

    },

    // ===============================
    // DELETE ORDER
    // ===============================
    delete: async (id) => {

        await db.query(
            `UPDATE db_orders SET trash = 1 WHERE order_id = ?`,
            [id]
        );

    }

};

module.exports = OrderService;