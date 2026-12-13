const { app, initializeDatabase } = require('../server');

module.exports = async function handler(req, res) {
    try {
        await initializeDatabase();
    } catch (error) {
        console.error('Failed to initialize database for Vercel:', error);
        return res.status(500).json({ success: false, message: 'Database initialization failed.' });
    }

    return app(req, res);
};
