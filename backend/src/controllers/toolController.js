const ToolConfiguration = require('../models/ToolConfiguration');
const MaintenanceTask = require('../models/MaintenanceTask');
const SavedReport = require('../models/SavedReport');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');

const getAllTools = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      return res.json({ success: true, data: store.tools });
    }
    const tools = await ToolConfiguration.find().sort({ toolNumber: 1 });
    res.json({ success: true, data: tools });
  } catch (err) {
    next(err);
  }
};

const getToolBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    if (!getDbStatus()) {
      const tool = store.tools.find((t) => t.slug === slug);
      if (!tool) return res.status(404).json({ success: false, message: 'Tool configuration not found' });
      return res.json({ success: true, data: tool });
    }
    const tool = await ToolConfiguration.findOne({ slug });
    if (!tool) {
      return res.status(404).json({ success: false, message: 'Tool configuration not found' });
    }
    res.json({ success: true, data: tool });
  } catch (err) {
    next(err);
  }
};

const getMaintenanceTasks = async (req, res, next) => {
  try {
    const { frequency, sessionKey } = req.query;
    if (!getDbStatus()) {
      let tasks = store.maintenanceTasks;
      if (frequency) tasks = tasks.filter((t) => t.frequency === frequency);
      if (sessionKey) tasks = tasks.filter((t) => t.sessionKey === sessionKey);
      return res.json({ success: true, data: tasks.slice(0, 100) });
    }
    const filter = {};
    if (frequency) filter.frequency = frequency;
    if (sessionKey) filter.sessionKey = sessionKey;
    const tasks = await MaintenanceTask.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, data: tasks });
  } catch (err) {
    next(err);
  }
};

const createMaintenanceTask = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const task = { _id: genId(), completed: false, ...req.body, createdAt: new Date() };
      store.maintenanceTasks.unshift(task);
      return res.status(201).json({ success: true, data: task });
    }
    const task = await MaintenanceTask.create({
      ...req.body,
      userId: req.user ? req.user._id : null,
    });
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const toggleMaintenanceTask = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const task = store.maintenanceTasks.find((t) => t._id === req.params.id);
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      task.completed = typeof req.body.completed === 'boolean' ? req.body.completed : !task.completed;
      return res.json({ success: true, data: task });
    }
    const task = await MaintenanceTask.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    task.completed = typeof req.body.completed === 'boolean' ? req.body.completed : !task.completed;
    await task.save();
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const saveReport = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const report = { _id: genId(), ...req.body, createdAt: new Date() };
      store.savedReports.unshift(report);
      return res.status(201).json({ success: true, data: report });
    }
    const report = await SavedReport.create({
      ...req.body,
      userId: req.user ? req.user._id : null,
    });
    res.status(201).json({ success: true, data: report });
  } catch (err) {
    next(err);
  }
};

const getSavedReports = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      let reports = store.savedReports;
      if (req.query.toolSlug) reports = reports.filter((r) => r.toolSlug === req.query.toolSlug);
      return res.json({ success: true, data: reports.slice(0, 30) });
    }
    const filter = {};
    if (req.query.toolSlug) filter.toolSlug = req.query.toolSlug;
    if (req.user) filter.userId = req.user._id;
    const reports = await SavedReport.find(filter).sort({ createdAt: -1 }).limit(30);
    res.json({ success: true, data: reports });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTools,
  getToolBySlug,
  getMaintenanceTasks,
  createMaintenanceTask,
  toggleMaintenanceTask,
  saveReport,
  getSavedReports,
};
