const mongoose = require('mongoose');

/**
 * Financial Record Schema Definition
 */
const recordSchema = new mongoose.Schema(
    {
        amount: {
            type: Number,
            required: [true, 'Please provide amount'],
            min: [0, 'Amount cannot be negative']
        },
        type: {
            type: String,
            required: [true, 'Please provide type (Income or Expense)'],
            enum: ['Income', 'Expense']
        },
        category: {
            type: String,
            required: [true, 'Please provide a category']
            // E.g., 'Groceries', 'Salary', 'Rent', 'Investments'
        },
        date: {
            type: Date,
            required: [true, 'Please provide a date'],
            default: Date.now
        },
        notes: {
            type: String,
            trim: true,
            maxlength: [500, 'Notes cannot exceed 500 characters']
        },
        createdBy: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        isDeleted: {
            type: Boolean,
            default: false,
            select: false // Hide this internally from standard JSON output
        }
    },
    {
        timestamps: true // Tracks exactly when the record was created/updated in the system
    }
);

// Add indexing for rapid filtering
recordSchema.index({ date: 1, type: 1, category: 1 });

// SOFT DELETE MIDDLEWARE
// Before completely outputting ANY find/findAndUpdate query, hide deleted ones
recordSchema.pre(/^find/, function(next) {
    this.find({ isDeleted: { $ne: true } });
    next();
});

recordSchema.pre('aggregate', function(next) {
    // Add match pipeline at beginning to filter deleted documents from aggregations
    this.pipeline().unshift({ $match: { isDeleted: { $ne: true } } });
    next();
});

module.exports = mongoose.model('Record', recordSchema);
