const mongoose = require('mongoose');

const maintenanceTaskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, default: null },
    sessionKey: { type: String, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    frequency: { type: String, enum: ['Monthly', 'Seasonal', 'Yearly'], required: true, index: true },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
    component: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MaintenanceTask', maintenanceTaskSchema);
