const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://Dhanashri:Sakshi12@cluster0.lmgomaa.mongodb.net/test?retryWrites=true&w=majority');
        console.log('Database connected...');
    } catch (err) {
        console.error('Database connection failed:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;