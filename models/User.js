const mongoose = require('mongoose');

/**
 * User Schema Definition
 */
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide a name'],
            trim: true,
            maxlength: [50, 'Name cannot exceed 50 characters']
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            lowercase: true,
            match: [
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email'
            ]
        },
        password: {
            type: String,
            required: [true, 'Please provide a password'],
            minlength: 6,
            select: false // Avoid including password by default in queries
        },
        role: {
            type: String,
            enum: ['Viewer', 'Analyst', 'Admin'],
            default: 'Viewer'
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    {
        timestamps: true // Automatically creates createdAt and updatedAt fields
    }
);

module.exports = mongoose.model('User', userSchema);
