const express = require("express");
const cors = require("cors");
require('dotenv').config();

const connectDB = require('./config/db')
const studentRoutes = require('./routes/studentRoutes')

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(studentRoutes);

connectDB();

app.get("/", (req, res) => {
    res.send("Student management Api is Running...");
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
