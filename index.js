// index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const app = express();
const port = process.env.PORT || 5000;
const cors = require('cors');

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'CourseMaster API is running!' });
});

// Mount routes
app.use('/api/courses', require('./routes/courses'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});