const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized - Token required'
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach decoded token (includes id, username, role, nama) to request
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid Token',
            error: err.message
        });
    }
};
