const db = require('../config/db');

exports.getMyVehicles = async (req, res) => {
    try {
        const [vehicles] = await db.query(
            'SELECT * FROM vehicles WHERE user_id = ? ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json({ data: vehicles });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.addVehicle = async (req, res) => {
    const { brand, model, year } = req.body;

    if (!brand || !model) {
        return res.status(400).json({ message: 'Brand dan model motor wajib diisi!' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO vehicles (user_id, brand, model, year) VALUES (?, ?, ?, ?)',
            [req.user.id, brand, model, year || null]
        );

        res.status(201).json({
            message: 'Motor berhasil ditambahkan!',
            vehicleId: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteVehicle = async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await db.query(
            'DELETE FROM vehicles WHERE id = ? AND user_id = ?',
            [id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Motor tidak ditemukan atau bukan milik Anda.' });
        }

        res.json({ message: 'Data motor berhasil dihapus!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};