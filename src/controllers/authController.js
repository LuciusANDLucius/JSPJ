const AuthService = require('../services/authService');
const jwt = require("jsonwebtoken");

const AuthController = {

    // ==========================
    // REGISTER
    // ==========================
   register: async (req, res) => {
        try {
            const user = await AuthService.register(req.body);
            res.status(201).json({
                message: "Register successful",
                user
            });
        } catch (err) {
            // THÊM DÒNG NÀY VÀO:
            console.error(">>> LỖI TẠI CONTROLLER:", err); 

            res.status(400).json({
                error: err.message
            });
        }
    },

    // ==========================
    // LOGIN
    // ==========================
    login: async (req, res) => {

        try {

            const { username, pass } = req.body;

            const user = await AuthService.login(username, pass);

            const token = jwt.sign(
                {
                    user_id: user.user_id,
                    username: user.username,
                    user_type: user.user_type
                },
                process.env.JWT_SECRET || "mysecretkey",
                { expiresIn: "7d" }
            );

            res.json({
                message: "Login successful",
                user,
                token
            });

        } catch (err) {

            res.status(401).json({
                error: err.message
            });

        }

    },

    // ==========================
    // PROFILE
    // ==========================
    profile: async (req, res) => {

        try {

            let userId = req.params.id 

            const user = await AuthService.getProfile(userId);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.json(user);

        } catch (err) {

            res.status(500).json({
                error: err.message
            });

        }

    },
     // ==========================
    // PROFILE
    // ==========================
    me: async (req, res) => {

        try {

            let userId = req.user.user_id;

            const user = await AuthService.getProfile(userId);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.json(user);

        } catch (err) {

            res.status(500).json({
                error: err.message
            });

        }

    },

    // ==========================
    // UPDATE PROFILE
    // ==========================
    updateProfile: async (req, res) => {

        try {

            const userId = req.user.user_id;

            const result = await AuthService.updateProfile(userId, req.body);

            res.json(result);

        } catch (err) {

            res.status(500).json({
                error: err.message
            });

        }

    },

    // ==========================
    // CHANGE PASSWORD
    // ==========================
    changePassword: async (req, res) => {

        try {

            const userId = req.user.user_id;

            const { oldPass, newPass } = req.body;

            const result = await AuthService.changePassword(
                userId,
                oldPass,
                newPass
            );

            res.json(result);

        } catch (err) {

            res.status(400).json({
                error: err.message
            });

        }

    }

};

module.exports = AuthController;