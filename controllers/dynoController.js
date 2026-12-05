exports.getPublicFeed = async (req, res, next) => {
    try {
        const { type, search } = req.query;

        let mockData = [
            // ==================== SPECIAL TIKTOKER CBR250RR SETUPS ====================
            {
                dyno_id: 101,
                title: "CibrunggRR Road-Race Street Spec",
                max_hp: 39.8,
                hp_rpm: 12800,
                max_torque_nm: 23.5,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 249.7,
                bore_mm: 62.0,
                stroke_mm: 41.4,
                ecu_piggyback: "aRacer SpeedTek APEXx + Quickshifter Standalone",
                exhaust_spec: "Custom Standard Racing Full Stainless 38mm",
                front_sprocket: 14,
                rear_sprocket: 42,
                brand: "Honda",
                model: "CBR250RR Non-SP",
                year: 2017,
                transmission_type: "manual",
                username: "CibrunggRR"
            },
            {
                dyno_id: 102,
                title: "k64_alea Red Racing Highway Cruiser",
                max_hp: 43.2,
                hp_rpm: 13200,
                max_torque_nm: 25.4,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 249.7,
                bore_mm: 62.0,
                stroke_mm: 41.4,
                ecu_piggyback: "ECUSHOP Full Standalone + Launch Control",
                exhaust_spec: "Prospeed Black Series Full System",
                front_sprocket: 14,
                rear_sprocket: 41,
                brand: "Honda",
                model: "CBR250RR SP",
                year: 2021,
                transmission_type: "manual",
                username: "k64_alea"
            },
            {
                dyno_id: 103,
                title: "k64_nino Tricolor Night Run Tuned",
                max_hp: 44.5,
                hp_rpm: 13400,
                max_torque_nm: 26.1,
                dyno_brand: "BRT Dyno",
                displacement_cc: 249.7,
                bore_mm: 62.0,
                stroke_mm: 41.4,
                ecu_piggyback: "aRacer Super M5 + OEM Quickshifter SP QS",
                exhaust_spec: "WR3 Titanium Carbon Full System",
                front_sprocket: 15,
                rear_sprocket: 43,
                brand: "Honda",
                model: "CBR250RR SP QS",
                year: 2022,
                transmission_type: "manual",
                username: "k64_nino"
            },

            // ==================== HONDA VARIO & MATIC ====================
            {
                dyno_id: 10,
                title: "Vario 125 KZR Bohlam Bore Up 153cc Daily",
                max_hp: 16.9,
                hp_rpm: 9300,
                max_torque_nm: 13.5,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 153.0,
                bore_mm: 58.0,
                stroke_mm: 57.9,
                ecu_piggyback: "ECU BRT Juken 5",
                exhaust_spec: "CMS Z1 Old Inlet 28mm",
                roller_weight_grams: "10.0",
                cvt_spring_rpm: 1500,
                brand: "Honda",
                model: "Vario 125 KZR",
                year: 2014,
                transmission_type: "matic",
                username: "vario125_kzr"
            },
            {
                dyno_id: 15,
                title: "Vario 160 eSP+ Bore Up 180cc KTC",
                max_hp: 22.1,
                hp_rpm: 9400,
                max_torque_nm: 17.8,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 178.0,
                bore_mm: 63.0,
                stroke_mm: 57.9,
                ecu_piggyback: "BRT Juken 5+",
                exhaust_spec: "Rob1 Standard Racing Vario 160",
                roller_weight_grams: "12.5",
                cvt_spring_rpm: 1500,
                brand: "Honda",
                model: "Vario 160",
                year: 2023,
                transmission_type: "matic",
                username: "vario160_speed"
            },

            // ==================== YAMAHA AEROX, MAXI & KAWASAKI ====================
            {
                dyno_id: 27,
                title: "Aerox 155 Old B65 Bore Up 63mm Kawahara",
                max_hp: 21.8,
                hp_rpm: 10100,
                max_torque_nm: 17.5,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 183.0,
                bore_mm: 63.0,
                stroke_mm: 58.7,
                ecu_piggyback: "BRT Juken 5 Dual Band",
                exhaust_spec: "Rob1 Standard Racing Aerox",
                roller_weight_grams: "10.0",
                cvt_spring_rpm: 1500,
                brand: "Yamaha",
                model: "Aerox 155 Old",
                year: 2018,
                transmission_type: "matic",
                username: "aerox_b65_master"
            },
            {
                dyno_id: 34,
                title: "XMAX Connected Tech MAX Bore Up 300cc",
                max_hp: 31.5,
                hp_rpm: 8200,
                max_torque_nm: 29.8,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 292.0,
                bore_mm: 75.0,
                stroke_mm: 66.0,
                ecu_piggyback: "IQUTECHE Piggyback Controller + aRacer",
                exhaust_spec: "Arrow Urban Full System",
                roller_weight_grams: "16.0",
                cvt_spring_rpm: 1500,
                brand: "Yamaha",
                model: "XMAX Connected",
                year: 2023,
                transmission_type: "matic",
                username: "trippindang"
            },
            {
                dyno_id: 36,
                title: "Lexi 125 VVA Bore Up 155cc NMAX Cylinder",
                max_hp: 17.9,
                hp_rpm: 9600,
                max_torque_nm: 14.8,
                dyno_brand: "MMS Dyno",
                displacement_cc: 155.1,
                bore_mm: 58.0,
                stroke_mm: 58.7,
                ecu_piggyback: "IQUTECHE Piggyback Fuel Controller",
                exhaust_spec: "Standard Racing Inlet 28mm Outlet 38mm",
                roller_weight_grams: "9.5",
                cvt_spring_rpm: 1500,
                brand: "Yamaha",
                model: "Lexi 125",
                year: 2019,
                transmission_type: "matic",
                username: "trippindang"
            },
            {
                dyno_id: 55,
                title: "ZX-25R Standard Inline-4 Screamer 17000 RPM",
                max_hp: 47.8,
                hp_rpm: 15500,
                max_torque_nm: 22.5,
                dyno_brand: "Dynojet 248i",
                displacement_cc: 249.8,
                bore_mm: 50.0,
                stroke_mm: 31.8,
                ecu_piggyback: "aRacer Super M5 ZX25R",
                exhaust_spec: "Prospeed Titanium Full System",
                front_sprocket: 14,
                rear_sprocket: 48,
                brand: "Kawasaki",
                model: "Ninja ZX-25R Standard",
                year: 2021,
                transmission_type: "manual",
                username: "zx25r_screamer"
            }
        ];

        // Filter Transmisi
        if (type) {
            mockData = mockData.filter(item => item.transmission_type === type);
        }

        // Filter Model / Brand / Title
        if (search) {
            const query = search.toLowerCase();
            mockData = mockData.filter(item => 
                item.model.toLowerCase().includes(query) ||
                item.brand.toLowerCase().includes(query) ||
                item.title.toLowerCase().includes(query) ||
                query.includes(item.model.toLowerCase())
            );
        }

        return res.json({ status: 'success', data: mockData });
    } catch (error) {
        return res.status(500).json({ status: 'error', message: error.message });
    }
};
