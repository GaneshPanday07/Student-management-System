const mongoose = require('mongoose')

const ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connect Successfully...")
    } catch (error) {
        console.log("Database connected. Error:", error.message)
        process.exit(1);
    }
}
module.exports = ConnectDB;