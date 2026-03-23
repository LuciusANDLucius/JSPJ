const db = require('../config/db');

const TopicService = {
    getAll: async (filters = {}) => {
        let sql = "SELECT * FROM db_topics WHERE 1=1";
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
        const [rows] = await db.query('SELECT * FROM db_topics WHERE topic_id=?', [id]);
        return rows;
    },

    create: async (data) => {
        const { name, description } = data;
        return await db.query(
            'INSERT INTO db_topics (name, description) VALUES (?, ?)',
            [name, description]
        );
    },

    update: async (id, data) => {
        const { name, description } = data;
        return await db.query(
            'UPDATE db_topics SET name=?, description=? WHERE topic_id=?',
            [name, description, id]
        );
    },

    delete: async (id) => {
        await db.query("UPDATE db_topics SET trash=1 WHERE topic_id=?", [id]);
    }
};

module.exports = TopicService;