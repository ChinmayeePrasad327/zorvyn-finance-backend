const express = require('express');
const recordController = require('../controllers/recordController');
const validate = require('../middlewares/validateMiddleware');
const { recordSchema, queryFilterSchema } = require('../validations/schemas');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

// Protect all record routes
router.use(protect);

router.route('/')
    // Analysts and Admins can view records
    .get(
        restrictTo('Analyst', 'Admin'), 
        validate(queryFilterSchema), 
        recordController.getAllRecords
    )
    // Only Admin can create records
    .post(
        restrictTo('Admin'), 
        validate(recordSchema), 
        recordController.createRecord
    );

router.route('/:id')
    // Analysts and Admins can view a specific record
    .get(
        restrictTo('Analyst', 'Admin'), 
        recordController.getRecord
    )
    // Only Admin can update or delete
    .put(
        restrictTo('Admin'), 
        validate(recordSchema), 
        recordController.updateRecord
    )
    .delete(
        restrictTo('Admin'), 
        recordController.deleteRecord
    );

module.exports = router;
