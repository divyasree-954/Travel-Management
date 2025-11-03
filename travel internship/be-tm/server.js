const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
dotenv.config();
connectDB();
const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
// Routes
app.use('/auth', require('./src/routes/authRoutes'));
app.use('/bookings', require('./src/routes/bookingRoutes'));
app.use('/admin', require('./src/routes/adminRoutes'));
app.get('/', (req, res) => res.send('API is running...'));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
