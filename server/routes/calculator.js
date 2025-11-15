const express = require('express');
const { protect } = require('../middleware/auth');
const {
  calculateMortgage,
  calculateCompoundInterest,
  calculateRetirementSavings
} = require('../utils/calculators');
const CalculationHistory = require('../models/CalculationHistory');

const router = express.Router();

// 输入验证函数
const validateInputs = (inputs) => {
  for (const key in inputs) {
    const value = parseFloat(inputs[key]);
    if (isNaN(value) || value < 0) {
      return { valid: false, message: `${key} 必须是非负数` };
    }
  }
  return { valid: true };
};

// @route   POST /api/calculator/mortgage
// @desc    房贷计算器
// @access  Private
router.post('/mortgage', protect, async (req, res) => {
  try {
    const { principal, annualRate, years } = req.body;

    const inputs = { principal, annualRate, years };
    const validation = validateInputs(inputs);

    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const results = calculateMortgage(
      parseFloat(principal),
      parseFloat(annualRate),
      parseFloat(years)
    );

    // 保存计算历史
    const history = await CalculationHistory.create({
      user: req.user._id,
      calculatorType: 'mortgage',
      inputs,
      results
    });

    res.json({
      results,
      historyId: history._id
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// @route   POST /api/calculator/compound
// @desc    复利计算器
// @access  Private
router.post('/compound', protect, async (req, res) => {
  try {
    const { principal, annualRate, years, compoundsPerYear = 1 } = req.body;

    const inputs = { principal, annualRate, years, compoundsPerYear };
    const validation = validateInputs(inputs);

    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const results = calculateCompoundInterest(
      parseFloat(principal),
      parseFloat(annualRate),
      parseFloat(years),
      parseInt(compoundsPerYear)
    );

    // 保存计算历史
    const history = await CalculationHistory.create({
      user: req.user._id,
      calculatorType: 'compound',
      inputs,
      results
    });

    res.json({
      results,
      historyId: history._id
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// @route   POST /api/calculator/retirement
// @desc    退休储蓄计算器
// @access  Private
router.post('/retirement', protect, async (req, res) => {
  try {
    const { currentSavings, monthlyContribution, annualRate, years } = req.body;

    const inputs = { currentSavings, monthlyContribution, annualRate, years };
    const validation = validateInputs(inputs);

    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const results = calculateRetirementSavings(
      parseFloat(currentSavings),
      parseFloat(monthlyContribution),
      parseFloat(annualRate),
      parseFloat(years)
    );

    // 保存计算历史
    const history = await CalculationHistory.create({
      user: req.user._id,
      calculatorType: 'retirement',
      inputs,
      results
    });

    res.json({
      results,
      historyId: history._id
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

// @route   GET /api/calculator/all-public
// @desc    无登录状态下的计算器演示（不保存历史）
// @access  Public
router.post('/all-public', async (req, res) => {
  try {
    const { type, data } = req.body;

    let results;

    switch (type) {
      case 'mortgage':
        const { principal, annualRate, years } = data;
        results = calculateMortgage(principal, annualRate, years);
        break;
      case 'compound':
        const { principal: p, annualRate: ar, years: y, compoundsPerYear = 1 } = data;
        results = calculateCompoundInterest(p, ar, y, compoundsPerYear);
        break;
      case 'retirement':
        const { currentSavings: cs, monthlyContribution: mc, annualRate: ar2, years: y2 } = data;
        results = calculateRetirementSavings(cs, mc, ar2, y2);
        break;
      default:
        return res.status(400).json({ message: '无效的计算器类型' });
    }

    res.json({ results });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
});

module.exports = router;
