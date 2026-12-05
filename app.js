const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const setupRoutes = require('./routes/setupRoutes');
const dynoRoutes = require('./routes/dynoRoutes');

// Import Error Middleware
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

// Register All Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/setups', setupRoutes);
app.use('/api/dyno', dynoRoutes);

// Root Route
app.get('/', (req, res) => {
    res.send('Vehicle Tuning API is running...');
});

// Global Error Handler Middleware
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