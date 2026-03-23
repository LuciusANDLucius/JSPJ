const db = require("../config/db");
const UserService = {
    getAll: async (filters = {}) => {
        let sql = "SELECT * FROM db_users WHERE 1=1";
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
        const [rows] = await db.query("SELECT * FROM db_users WHERE user_id=?", [id]);
        return rows;
    },

    create: async (user) => {
        const { username, email, password, fullname, role, status } = user;
        const [result] = await db.execute(
            `INSERT INTO db_users (username, fullname, email, pass, status, trash)
     VALUES (?, ?, ?, ?, 1, 0)`,
            [username, fullname, email, hashedPass]
        );
        return result.insertId;
    },

    update: async (id, user) => {
        const { username, email, password, fullname, role, status } = user;
        await db.query(
            "UPDATE db_users SET username=?, email=?, password=?, fullname=?, role=?, status=? WHERE user_id=?",
            [username, email, password, fullname, role, status, id]
        );
    },

    delete: async (id) => {
        await db.query("UPDATE db_users SET trash=1 WHERE user_id=?", [id]);
    }
}
module.exports = UserService;