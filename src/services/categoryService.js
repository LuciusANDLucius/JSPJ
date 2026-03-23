const db = require("../config/db");
const CategoryService = {
    getAll: async (filters = {}) => {
        let sql = "SELECT * FROM db_categories WHERE 1=1";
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
        const [rows] = await db.query("SELECT * FROM db_categories WHERE cat_id=?", [id]);
        return rows;
    },

    create: async (cat) => {
        const { cat_name, alias, parent_id, status } = cat;
        const [result] = await db.query(
            "INSERT INTO db_categories (cat_name, alias, parent_id, status) VALUES (?, ?, ?, ?)",
            [cat_name, alias, parent_id, status]
        );
        console.log(result);
        return result.insertId;
    },

    update: async (id, cat) => {
        const { cat_name, alias, parent_id, status } = cat;
        await db.query(
            "UPDATE db_categories SET cat_name=?, alias=?, parent_id=?, status=? WHERE cat_id=?",
            [cat_name, alias, parent_id, status, id]
        );
    },

    delete: async (id) => {
        await db.query("UPDATE db_categories SET trash=1 WHERE cat_id=?", [id]);
    }
}
module.exports = CategoryService;