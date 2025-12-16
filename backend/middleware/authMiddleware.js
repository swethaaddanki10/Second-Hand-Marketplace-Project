const jwt = require('jsonwebtoken');
    const { User } = require('../models/userModel');

    const authMiddleware = async (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized access' });
    }

    try {
        const decoded = jwt.verify(token, 'your_jwt_secret'); // Use your actual JWT secret
        req.user = await User.findByPk(decoded.id); // Assuming you store user id in JWT payload
        next();
    } catch (error) {
        res.status(401).json({ message: 'Unauthorized access' });
    }
    };

    module.exports = authMiddleware;