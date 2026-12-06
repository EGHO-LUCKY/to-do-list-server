require('dotenv').config();
const express = require('express');
const todoRoute = require('./routes/todoRoute');

const app = express();

// REGISTER MIDDLEWARE
app.use(express.json());


// CONNECT TO DB
const connectDB = require('./config/db');
connectDB();


// REGISTER ROUTE
app.use("/api/", todoRoute);

// HANDLES UNDEFINED ROUTES
app.use((req, res) => {
    res.status(404).send("This route is not available");
});

// SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at PORT ${PORT}`);
})