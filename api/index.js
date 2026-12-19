const express = require("express");
const cors = require("cors");
require('dotenv').config();

const connectDB = require('./config/db')

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("Student management Api is Running...");
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
