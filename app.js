require('dotenv').config();
const express = require('express');

const app = express();

// REGISTER MIDDLEWARE
app.use(express.json());


// CONNECT TO DB
const connectDB = require('./config/db');
connectDB();

// SERVER
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running at PORT ${PORT}`);
})