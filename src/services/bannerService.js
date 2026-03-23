const db = require('../config/db');

const BannerService = {
    getAll: async (filters = {}) => {
        let sql = "SELECT * FROM db_banners WHERE 1=1";
        let params = [];

        if (filters.trash !== undefined) {
            sql += " AND trash = ?";
            params.push(filters.trash);
        }

        if (filters.status !== undefined) {
            sql += " AND status = ?";
            params.push(filters.status);
        }

        const [rows] = await db.query(sql, params);
        return rows;
    },



    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM db_banners WHERE banner_id=?', [id]);
        return rows;
    },


    create: async (data) => {
        const { title, image_url, link, is_active, position } = data;
        return await db.query(
            'INSERT INTO db_banners (title, image_url, link, is_active, position) VALUES (?, ?, ?, ?, ?)',
            [title, image_url, link, is_active ?? 1, position ?? 0]
        );
    },
    /**
     * @swagger
     * /api/banners/{id}:
     *   put:
     *     summary: Update banner
     *     tags: [Banners]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Banner'
     *     responses:
     *       200:
     *         description: Banner updated
     */
    update: async (id, data) => {
        const { title, image_url, link, is_active, position } = data;
        return await db.query(
            'UPDATE db_banners SET title=?, image_url=?, link=?, is_active=?, position=? WHERE banner_id=?',
            [title, image_url, link, is_active, position, id]
        );
    },
    /**
     * @swagger
     * /api/banners/{id}:
     *   delete:
     *     summary: Delete banner
     *     tags: [Banners]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Banner deleted
     */
    delete: async (id) => {
        await db.query("UPDATE db_banners SET trash=1 WHERE banner_id=?", [id]);
    }
};

module.exports = BannerService;