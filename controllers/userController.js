const db = require('../config/db');

// AMBIL PROFIL USER AKTIFF & STATISTIK GARASI
exports.getUserProfile = async (req, res) => {
    try {
        // Ambil data dasar user
        const [users] = await db.query(
            'SELECT id, username, email, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        }

        const user = users[0];

        // Hitung total motor milik user
        const [vehicleCount] = await db.query(
            'SELECT COUNT(*) AS total_vehicles FROM vehicles WHERE user_id = ?',
            [req.user.id]
        );

        // Hitung total setup milik user
        const [setupCount] = await db.query(
            `SELECT COUNT(s.id) AS total_setups 
             FROM setups s 
             JOIN vehicles v ON s.vehicle_id = v.id 
             WHERE v.user_id = ?`,
            [req.user.id]
        );

        res.json({
            user: {
                ...user,
                total_vehicles: vehicleCount[0].total_vehicles,
                total_setups: setupCount[0].total_setups
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};