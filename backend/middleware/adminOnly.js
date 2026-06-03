/**
 * Admin-only middleware
 * Checks if the user has admin role
 */
module.exports = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            message: 'Unauthorized - Token required'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Forbidden - Admin access required'
        });
    }

    next();
};
