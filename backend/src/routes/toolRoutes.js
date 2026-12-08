const express = require('express');
const {
  getAllTools,
  getToolBySlug,
  getMaintenanceTasks,
  createMaintenanceTask,
  toggleMaintenanceTask,
  saveReport,
  getSavedReports,
} = require('../controllers/toolController');

const router = express.Router();

router.get('/', getAllTools);
router.get('/maintenance-tasks', getMaintenanceTasks);
router.post('/maintenance-tasks', createMaintenanceTask);
router.patch('/maintenance-tasks/:id', toggleMaintenanceTask);
router.post('/reports', saveReport);
router.get('/reports', getSavedReports);
router.get('/:slug', getToolBySlug);

module.exports = router;
