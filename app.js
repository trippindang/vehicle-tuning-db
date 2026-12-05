const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const setupRoutes = require('./routes/setupRoutes');
const dynoRoutes = require('./routes/dynoRoutes');

const errorHandler = require('./middlewares/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Serve file statis dari folder public
app.use(express.static(path.join(__dirname, 'public')));

// 2. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/setups', setupRoutes);
app.use('/api/dyno', dynoRoutes);

// 3. SPA Fallback (Kembalikan index.html untuk semua route non-API)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
    try {
        await db.query('SELECT 1');
        console.log(`Server running on port ${PORT} & MySQL Connected!`);
    } catch (error) {
        console.error('Database connection failed:', error.message);
    }
});