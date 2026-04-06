const Record = require('../models/Record');
const AppError = require('../utils/appError');

/**
 * Create a new financial record
 * @route POST /api/records
 * @access Admin
 */
exports.createRecord = async (req, res, next) => {
    try {
        const { amount, type, category, date, notes } = req.body;

        const newRecord = await Record.create({
            amount,
            type,
            category,
            date: date ? new Date(date) : undefined,
            notes,
            createdBy: req.user._id // attached by auth middleware
        });

        res.status(201).json({
            status: 'success',
            data: {
                record: newRecord
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get all records with optional filtering
 * @route GET /api/records
 * @access Analyst, Admin
 */
exports.getAllRecords = async (req, res, next) => {
    try {
        let filter = {};
        
        // Filtering
        if (req.query.type) filter.type = req.query.type;
        if (req.query.category) filter.category = req.query.category;
        
        // Search Support (Notes or Category)
        if (req.query.search) {
            filter.$or = [
                { notes: { $regex: req.query.search, $options: 'i' } },
                { category: { $regex: req.query.search, $options: 'i' } }
            ];
        }
        
        // Date range filtering
        if (req.query.startDate || req.query.endDate) {
            filter.date = {};
            if (req.query.startDate) filter.date.$gte = new Date(req.query.startDate);
            if (req.query.endDate) filter.date.$lte = new Date(req.query.endDate);
        }

        // Pagination setup
        const page = req.query.page * 1 || 1;
        const limit = req.query.limit * 1 || 10;
        const skip = (page - 1) * limit;

        const records = await Record.find(filter)
            .sort('-date')
            .skip(skip)
            .limit(limit);

        // Count total for frontend calculation
        const total = await Record.countDocuments(filter);

        res.status(200).json({
            status: 'success',
            results: records.length,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            data: {
                records
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get a single record
 * @route GET /api/records/:id
 * @access Analyst, Admin
 */
exports.getRecord = async (req, res, next) => {
    try {
        const record = await Record.findById(req.params.id);

        if (!record) {
            return next(new AppError('No record found with that ID', 404));
        }

        res.status(200).json({
            status: 'success',
            data: {
                record
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Update a record
 * @route PUT /api/records/:id
 * @access Admin
 */
exports.updateRecord = async (req, res, next) => {
    try {
        const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!record) {
            return next(new AppError('No record found with that ID', 404));
        }

        res.status(200).json({
            status: 'success',
            data: {
                record
            }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Delete a record (Soft Delete)
 * @route DELETE /api/records/:id
 * @access Admin
 */
exports.deleteRecord = async (req, res, next) => {
    try {
        const record = await Record.findByIdAndUpdate(req.params.id, { isDeleted: true });

        if (!record) {
            return next(new AppError('No record found with that ID', 404));
        }

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (err) {
        next(err);
    }
};
