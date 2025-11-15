const express = require('express');
const { protect } = require('../middleware/auth');
const CalculationHistory = require('../models/CalculationHistory');

const router = express.Router();

// @route   GET /api/history
// @desc    获取用户的计算历史
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { page = 1, limit = 10, type } = req.query;
    const query = { user: req.user._id };

    // 按计算器类型筛选（如果提供）
    if (type && ['mortgage', 'compound', 'retirement'].includes(type)) {
      query.calculatorType = type;
    }

    const history = await CalculationHistory.find(query)
      .sort({ calculatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('user', 'username email');

    const total = await CalculationHistory.countDocuments(query);

    res.json({
      history,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// @route   GET /api/history/:id
// @desc    获取单个计算历史的详细信息
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const history = await CalculationHistory.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('user', 'username email');

    if (!history) {
      return res.status(404).json({ message: '计算历史未找到' });
    }

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// @route   DELETE /api/history/:id
// @desc    删除计算历史记录
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const history = await CalculationHistory.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!history) {
      return res.status(404).json({ message: '计算历史未找到' });
    }

    res.json({ message: '计算历史已删除' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

module.exports = router;
