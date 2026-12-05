const db = require('../config/db');

// TAMBAH SETUP BARU
exports.createSetup = async (req, res) => {
    const { vehicle_id } = req.params;
    const {
        title,
        is_public,
        bore_mm,
        stroke_mm,
        compression_ratio,
        ecu_piggyback,
        injector_cc,
        exhaust_spec,
        roller_weight_grams,
        cvt_spring_rpm,
        front_sprocket,
        rear_sprocket,
        notes
    } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Judul setup (title) wajib diisi!' });
    }

    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [vehicles] = await connection.query(
            'SELECT * FROM vehicles WHERE id = ? AND user_id = ?',
            [vehicle_id, req.user.id]
        );

        if (vehicles.length === 0) {
            await connection.rollback();
            return res.status(404).json({ message: 'Motor tidak ditemukan atau bukan milik Anda.' });
        }

        const [setupResult] = await connection.query(
            'INSERT INTO setups (vehicle_id, title, is_public) VALUES (?, ?, ?)',
            [vehicle_id, title, is_public ?? false]
        );
        const setupId = setupResult.insertId;

        if (bore_mm && stroke_mm) {
            const bore = parseFloat(bore_mm);
            const stroke = parseFloat(stroke_mm);
            const displacement_cc = ((Math.PI * Math.pow(bore, 2) * stroke) / 4000).toFixed(2);

            await connection.query(
                `INSERT INTO engine_specs 
                (setup_id, bore_mm, stroke_mm, displacement_cc, compression_ratio, ecu_piggyback, injector_cc, exhaust_spec) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    setupId,
                    bore,
                    stroke,
                    displacement_cc,
                    compression_ratio || null,
                    ecu_piggyback || null,
                    injector_cc || null,
                    exhaust_spec || null
                ]
            );
        }

        if (roller_weight_grams || cvt_spring_rpm || front_sprocket || rear_sprocket || notes) {
            await connection.query(
                `INSERT INTO transmission_specs 
                (setup_id, roller_weight_grams, cvt_spring_rpm, front_sprocket, rear_sprocket, notes) 
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    setupId,
                    roller_weight_grams || null,
                    cvt_spring_rpm || null,
                    front_sprocket || null,
                    rear_sprocket || null,
                    notes || null
                ]
            );
        }

        await connection.commit();

        res.status(201).json({
            message: 'Setup modifikasi berhasil disimpan!',
            setupId
        });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: 'Server error saat menyimpan setup', error: error.message });
    } finally {
        connection.release();
    }
};

// DETAIL SETUP (DILENGKAPI KALKULASI RASIO KOPLING & CVT)
exports.getSetupDetail = async (req, res) => {
    const { setup_id } = req.params;

    try {
        const [setups] = await db.query(
            `SELECT s.id AS setup_id, s.title, s.is_active, s.is_public, s.created_at,
                    v.brand, v.model, v.year,
                    e.bore_mm, e.stroke_mm, e.displacement_cc, e.compression_ratio, e.ecu_piggyback, e.injector_cc, e.exhaust_spec,
                    t.roller_weight_grams, t.cvt_spring_rpm, t.front_sprocket, t.rear_sprocket, t.notes
             FROM setups s
             JOIN vehicles v ON s.vehicle_id = v.id
             LEFT JOIN engine_specs e ON s.id = e.setup_id
             LEFT JOIN transmission_specs t ON s.id = t.setup_id
             WHERE s.id = ? AND v.user_id = ?`,
            [setup_id, req.user.id]
        );

        if (setups.length === 0) {
            return res.status(404).json({ message: 'Setup tidak ditemukan.' });
        }

        const data = setups[0];

        // Kalkulasi Tambahan Transmisi Manual/Kopling (Final Gear Ratio)
        let gear_ratio = null;
        if (data.front_sprocket && data.rear_sprocket) {
            gear_ratio = (parseFloat(data.rear_sprocket) / parseFloat(data.front_sprocket)).toFixed(2);
        }

        res.json({
            data: {
                ...data,
                gear_ratio: gear_ratio ? parseFloat(gear_ratio) : null
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// HAPUS SETUP
exports.deleteSetup = async (req, res) => {
    const { setup_id } = req.params;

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

        await db.query('DELETE FROM setups WHERE id = ?', [setup_id]);

        res.json({ message: 'Setup berhasil dihapus!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};