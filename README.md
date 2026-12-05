# Vehicle Setup & Dyno Database API

RESTful API backend yang dirancang khusus untuk manajemen spesifikasi modifikasi kendaraan (motor matic & kopling), pengujian performa dyno run, serta eksplorasi database racikan mesin publik.

---

## Fitur Utama

- **Authentication System**: Register & Login berbasis JWT (JSON Web Token) dengan hashing password bcryptjs.
- **Garage / Vehicle Management**: CRUD data kendaraan milik user.
- **Engine Spec & Automatic CC Calculation**: Fitur kalkulasi kapasitas mesin otomatis (Bore^2 x Stroke x pi / 4000) serta pencatatan ECU, injektor, dan knalpot.
- **Flexible Transmission Setup**:
  - **Matic (CVT)**: Roller weight (gram), per CVT (RPM), dan catatan custom pulley.
  - **Manual / Kopling**: Ukuran sprocket depan/belakang dan kalkulasi otomatis Final Gear Ratio.
- **Dyno Runs Tracker**: Catatan performa Max Horsepower (HP), Max Torque (Nm), serta brand dyno.
- **Public Feed & Exploration**: Database publik racikan motor user lain yang bisa difilter berdasarkan brand, jenis transmisi (matic/manual), dan kapasitas mesin (CC).
- **Auto-Seeder**: Script khusus untuk mengisi dummy data motor matic (bore-up 155cc) dan motor manual (spec circuit).

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL (mysql2 with Connection Pool)
- **Authentication**: JWT & bcryptjs
- **Environment & Tools**: dotenv, cors, nodemon

---

## Struktur Projek

```text
vehicle-tuning-db/
├── config/
│   ├── db.js          # Koneksi MySQL Database
│   └── seed.js        # Script Seeder Data Dummy
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── vehicleController.js
│   ├── setupController.js
│   └── dynoController.js
├── middlewares/
│   ├── authMiddleware.js   # Verifikasi Token JWT
│   └── errorMiddleware.js  # Global Error Handler
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── vehicleRoutes.js
│   ├── setupRoutes.js
│   └── dynoRoutes.js
├── .env
├── app.js             # Entry Point Server
└── package.json