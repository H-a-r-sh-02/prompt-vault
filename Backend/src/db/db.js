const mongoose = require("mongoose");

async function connectDB() {
    mongoose.connect(process.env.MONGODB_URL)
    .then(console.log("Connected to MongoDB"))
    .catch(console.error);
}

module.exports = { connectDB }