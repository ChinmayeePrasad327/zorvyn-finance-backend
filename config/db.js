const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

/**
 * Establishes connection to the MongoDB database using Mongoose and MongoMemoryServer.
 */
const connectDB = async () => {
    try {
        const mongoServer = await MongoMemoryServer.create();
        const uri = mongoServer.getUri();

        const conn = await mongoose.connect(uri);
        console.log(`✅ InMemory MongoDB Connected: ${conn.connection.host} `);
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
