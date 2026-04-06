const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

// Protect all dashboard routes
router.use(protect);

// Dashboards can be accessed by Viewers, Analysts and Admins
router.use(restrictTo('Viewer', 'Analyst', 'Admin'));

router.get('/summary', dashboardController.getSummary);
router.get('/category-totals', dashboardController.getCategoryTotals);
router.get('/trends', dashboardController.getTrends);
router.get('/recent-activity', dashboardController.getRecentActivity);

module.exports = router;
