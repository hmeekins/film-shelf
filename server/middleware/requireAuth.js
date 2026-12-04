// Hayes Meekins

const User = require("../models/User");

async function requireAuth(req, res, next) {
    try {
        if (!req.session?.userId) {
            return res.status(401).json({
                error: "You must be logged in."
            });
        }

        const user = await User.exists({
            _id: req.session.userId
        });

        if (!user) {
            return res.status(401).json({
                error: "You must be logged in."
            });
        }

        next();
    } catch (error) {
        next(error);
    }
}

module.exports = requireAuth;