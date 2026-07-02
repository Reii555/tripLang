const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/epalDB';

async function connectToMongo() {
    try {
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB via Mongoose!');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
}

function getDb() {
    return mongoose.connection;
}

module.exports = { connectToMongo, getDb };