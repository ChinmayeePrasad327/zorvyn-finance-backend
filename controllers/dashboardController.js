const Record = require('../models/Record');
const AppError = require('../utils/appError');

/**
 * Get Dashboard Summaries
 * Returns Total Income, Total Expenses, Net Balance
 * @route GET /api/dashboard/summary
 * @access Analyst, Admin
 */
exports.getSummary = async (req, res, next) => {
    try {
        // Aggregation pipeline to sum up Income and Expense separately natively in MongoDB
        const summary = await Record.aggregate([
            {
                $group: {
                    _id: '$type',
                    totalAmount: { $sum: '$amount' }
                }
            }
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        summary.forEach(item => {
            if (item._id === 'Income') totalIncome = item.totalAmount;
            if (item._id === 'Expense') totalExpense = item.totalAmount;
        });

        const netBalance = totalIncome - totalExpense;

        res.status(200).json({
            status: 'success',
            data: {
                totalIncome,
                totalExpense,
                netBalance
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get Category-wise Totals
 * Useful for frontend pie charts (e.g., Spending by Category)
 * @route GET /api/dashboard/category-totals
 * @access Analyst, Admin
 */
exports.getCategoryTotals = async (req, res, next) => {
    try {
        const typeFilter = req.query.type ? { type: req.query.type } : {};
        
        const categoryTotals = await Record.aggregate([
            {
                $match: typeFilter
            },
            {
                $group: {
                    _id: '$category',
                    total: { $sum: '$amount' }
                }
            },
            {
                $sort: { total: -1 } // Sort descending by total amount
            }
        ]);

        res.status(200).json({
            status: 'success',
            data: {
                categoryTotals
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get Monthly Trends (Last 6 Months, for instance)
 * Useful for line charts showing income vs expense over time
 * @route GET /api/dashboard/trends
 * @access Analyst, Admin
 */
exports.getTrends = async (req, res, next) => {
    try {
        // Look back 6 months from today
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const trends = await Record.aggregate([
            {
                $match: {
                    date: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: {
                        month: { $month: '$date' },
                        year: { $year: '$date' },
                        type: '$type'
                    },
                    total: { $sum: '$amount' }
                }
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 }
            }
        ]);

        res.status(200).json({
            status: 'success',
            data: {
                trends
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get Recent Activity
 * Useful for building a timeline of the most recent financial entries
 * @route GET /api/dashboard/recent-activity
 * @access Analyst, Admin
 */
exports.getRecentActivity = async (req, res, next) => {
    try {
        const limit = req.query.limit * 1 || 5;

        const recentActivity = await Record.find()
            .sort('-date')
            .limit(limit)
            .populate('createdBy', 'name email'); // Optionally grab user details

        res.status(200).json({
            status: 'success',
            results: recentActivity.length,
            data: {
                recentActivity
            }
        });
    } catch (err) {
        next(err);
    }
};
