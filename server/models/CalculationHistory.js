const mongoose = require('mongoose');

const CalculationHistorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  calculatorType: {
    type: String,
    required: [true, '计算器类型是必需的'],
    enum: ['mortgage', 'compound', 'retirement']
  },
  inputs: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  results: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  calculatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CalculationHistory', CalculationHistorySchema);
