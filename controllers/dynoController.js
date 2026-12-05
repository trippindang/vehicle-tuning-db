const db = require('../config/db');

// TAMBAH HASIL DYNO RUN
exports.addDynoRun = async (req, res) => {
    const { setup_id } = req.params;
    const { max_hp, hp_rpm, max_torque_nm, torque_rpm, dyno_brand, chart_image_url, tested_at } = req.body;

    if (!max_hp || !max_torque_nm) {
        return res.status(400).json({ message: 'Max HP dan Max Torque wajib diisi!' });
    }

    try {
        const [setups] = await db.query(
            `SELECT s.id FROM setups s 
             JOIN vehicles v ON s.vehicle_id = v.id 
             WHERE s.id = ? AND v.user_id = ?`,
            [setup_id, req.user.id]
        );

        if (setups.length === 0) {
            return res.status(404).json({ message: 'Setup tidak ditemukan atau bukan milik Anda.' });
        }

        const [result] = await db.query(
            `INSERT INTO dyno_runs 
            (setup_id, max_hp, hp_rpm, max_torque_nm, torque_rpm, dyno_brand, chart_image_url, tested_at) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                setup_id,
                max_hp,
                hp_rpm || null,
                max_torque_nm,
                torque_rpm || null,
                dyno_brand || null,
                chart_image_url || null,
                tested_at || null
            ]
        );

        res.status(201).json({
            message: 'Data Dyno Run berhasil disimpan!',
            dynoId: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// EXPLORE PUBLIC SETUPS WITH FILTER (BRAND, TYPE MATIC/MANUAL, CC)
exports.getPublicSetups = async (req, res) => {
    const { brand, type, min_cc, max_cc, search } = req.query;

    let query = `
        SELECT s.id AS setup_id, s.title, v.brand, v.model, v.year, u.username,
               e.displacement_cc, e.bore_mm, e.stroke_mm, e.ecu_piggyback, e.exhaust_spec,
               t.roller_weight_grams, t.cvt_spring_rpm, t.front_sprocket, t.rear_sprocket,
               d.max_hp, d.hp_rpm, d.max_torque_nm, d.dyno_brand
        FROM setups s
        JOIN vehicles v ON s.vehicle_id = v.id
        JOIN users u ON v.user_id = u.id
        LEFT JOIN engine_specs e ON s.id = e.setup_id
        LEFT JOIN transmission_specs t ON s.id = t.setup_id
        LEFT JOIN dyno_runs d ON s.id = d.setup_id
        WHERE s.is_public = true
    `;

    const params = [];

    if (brand) {
        query += ` AND v.brand LIKE ?`;
        params.push(`%${brand}%`);
    }

    if (search) {
        query += ` AND (v.model LIKE ? OR s.title LIKE ?)`;
        params.push(`%${search}%`, `%${search}%`);
    }

    if (min_cc) {
        query += ` AND e.displacement_cc >= ?`;
        params.push(parseFloat(min_cc));
    }

    if (max_cc) {
        query += ` AND e.displacement_cc <= ?`;
        params.push(parseFloat(max_cc));
    }

    if (type === 'matic') {
        query += ` AND (t.roller_weight_grams IS NOT NULL OR t.cvt_spring_rpm IS NOT NULL)`;
    } else if (type === 'manual') {
        query += ` AND (t.front_sprocket IS NOT NULL OR t.rear_sprocket IS NOT NULL)`;
    }

    query += ` ORDER BY s.created_at DESC`;

    try {
        const [rows] = await db.query(query, params);
        res.json({ total: rows.length, data: rows });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};