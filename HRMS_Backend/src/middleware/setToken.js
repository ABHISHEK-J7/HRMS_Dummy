const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'AUTH_TOKEN';
const setToken = (res, userId, userType) => {
    // Create JWT token with consistent expiration
    const token = jwt.sign(
        { id: userId, type: userType }, 
        process.env.JWT_SECRET, 
        { expiresIn: '3h' }
    );

    // Set cookie with generic name for all user types
    res.cookie(COOKIE_NAME, token, {
        httpOnly: true,                    // Prevent XSS attacks
        sameSite: 'None',                  // Required for cross-origin requests
        secure: true,                      // Required for HTTPS (production)
        maxAge: 3 * 60 * 60 * 1000,       // 3 hours in milliseconds
    });
    
    return token; // Return token for potential use
};

module.exports = {
    setToken,
    COOKIE_NAME
};
