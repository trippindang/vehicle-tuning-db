const db = require('./db');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
    try {
        console.log('Memulai seeding data...');

        // 1. Buat User Dummy
        const passwordHash = await bcrypt.hash('password123', 10);
        const [userResult] = await db.query(
            `INSERT INTO users (username, email, password_hash) 
             VALUES (?, ?, ?) 
             ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)`,
            ['tunermaster', 'tuner@example.com', passwordHash]
        );
        const userId = userResult.insertId;

        // 2. Clear data lama (opsional untuk reset)
        await db.query('SET FOREIGN_KEY_CHECKS = 0');
        await db.query('TRUNCATE TABLE dyno_runs');
        await db.query('TRUNCATE TABLE transmission_specs');
        await db.query('TRUNCATE TABLE engine_specs');
        await db.query('TRUNCATE TABLE setups');
        await db.query('TRUNCATE TABLE vehicles');
        await db.query('SET FOREIGN_KEY_CHECKS = 1');

        // 3. Insert Motor Matic (Lexi / NMAX / XMAX)
        const [maticVehicle] = await db.query(
            'INSERT INTO vehicles (user_id, brand, model, year) VALUES (?, ?, ?, ?)',
            [userId, 'Yamaha', 'Lexi 125', 2019]
        );
        const maticVehicleId = maticVehicle.insertId;

        // Setup Matic (Bore Up 155cc + Custom CVT)
        const [maticSetup] = await db.query(
            'INSERT INTO setups (vehicle_id, title, is_active, is_public) VALUES (?, ?, ?, ?)',
            [maticVehicleId, 'Daily Touring 155cc CVT Custom', true, true]
        );
        const maticSetupId = maticSetup.insertId;

        // Spec Mesin Matic (Bore 58mm x Stroke 58.7mm = 155.09cc)
        await db.query(
            `INSERT INTO engine_specs 
            (setup_id, bore_mm, stroke_mm, displacement_cc, compression_ratio, ecu_piggyback, exhaust_spec) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [maticSetupId, 58.00, 58.70, 155.09, 11.5, 'IQUTECHE Piggyback', 'Standar Racing 28-38mm']
        );

        // Spec Transmisi Matic (Roller + Per CVT)
        await db.query(
            `INSERT INTO transmission_specs 
            (setup_id, roller_weight_grams, cvt_spring_rpm, notes) 
            VALUES (?, ?, ?, ?)`,
            [maticSetupId, 10.50, 1500, 'Roller silang 10g & 11g, per CVT 1500 RPM, pulley bubut 13.8 derajat']
        );

        // Hasil Dyno Matic
        await db.query(
            `INSERT INTO dyno_runs 
            (setup_id, max_hp, hp_rpm, max_torque_nm, torque_rpm, dyno_brand) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [maticSetupId, 14.80, 9200, 12.50, 7500, 'MOTO-1 Dyno']
        );

        // 4. Insert Motor Kopling/Manual (CBR250RR / ZX-25R)
        const [manualVehicle] = await db.query(
            'INSERT INTO vehicles (user_id, brand, model, year) VALUES (?, ?, ?, ?)',
            [userId, 'Honda', 'CBR250RR', 2017]
        );
        const manualVehicleId = manualVehicle.insertId;

        // Setup Manual (Track Day / Cornering)
        const [manualSetup] = await db.query(
            'INSERT INTO setups (vehicle_id, title, is_active, is_public) VALUES (?, ?, ?, ?)',
            [manualVehicleId, 'Circuit / Cornering Setup 250cc', true, true]
        );
        const manualSetupId = manualSetup.insertId;

        // Spec Mesin Manual (Bore 62mm x Stroke 41.4mm = 249.96cc)
        await db.query(
            `INSERT INTO engine_specs 
            (setup_id, bore_mm, stroke_mm, displacement_cc, compression_ratio, ecu_piggyback, exhaust_spec) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [manualSetupId, 62.00, 41.40, 249.96, 12.1, 'aRacer Super RC2', 'Full System Competition 38-51mm']
        );

        // Spec Transmisi Manual (Sprocket Gir Depan/Belakang)
        await db.query(
            `INSERT INTO transmission_specs 
            (setup_id, front_sprocket, rear_sprocket, notes) 
            VALUES (?, ?, ?, ?)`,
            [manualSetupId, 14, 45, 'Rantai 520, Rasio final gear 3.21']
        );

        // Hasil Dyno Manual
        await db.query(
            `INSERT INTO dyno_runs 
            (setup_id, max_hp, hp_rpm, max_torque_nm, torque_rpm, dyno_brand) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [manualSetupId, 38.50, 13000, 23.10, 11000, 'Dynojet 250i']
        );

        console.log('Seeding data sukses!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding gagal:', error.message);
        process.exit(1);
    }
};

seedDatabase();