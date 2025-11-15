// 房贷计算器 - 使用PMT公式
// Payment = Principal × [r(1+r)^n] / [(1+r)^n - 1]
const calculateMortgage = (principal, annualRate, years) => {
  const monthlyRate = annualRate / 100 / 12; // 月利率
  const totalPayments = years * 12; // 总还款期数

  // 计算月供
  const monthlyPayment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
    (Math.pow(1 + monthlyRate, totalPayments) - 1);

  // 总还款金额
  const totalPayment = monthlyPayment * totalPayments;

  // 总利息
  const totalInterest = totalPayment - principal;

  return {
    principal: parseFloat(principal.toFixed(2)),
    annualRate: parseFloat(annualRate.toFixed(2)),
    years: parseInt(years),
    monthlyPayment: parseFloat(monthlyPayment.toFixed(2)),
    totalPayment: parseFloat(totalPayment.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2))
  };
};

// 复利计算器 - FV = P × (1 + r/n)^(nt)
const calculateCompoundInterest = (principal, annualRate, years, compoundsPerYear = 1) => {
  const rate = annualRate / 100;

  // 未来价值
  const futureValue =
    principal *
    Math.pow(1 + rate / compoundsPerYear, compoundsPerYear * years);

  // 总利息
  const totalInterest = futureValue - principal;

  return {
    principal: parseFloat(principal.toFixed(2)),
    annualRate: parseFloat(annualRate.toFixed(2)),
    years: parseInt(years),
    compoundsPerYear: parseInt(compoundsPerYear),
    futureValue: parseFloat(futureValue.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2))
  };
};

// 退休储蓄计算器 - 年金终值公式
// 每月付款的年金终值: FV = PMT × [((1+r)^n - 1) / r]
const calculateRetirementSavings = (
  currentSavings,
  monthlyContribution,
  annualRate,
  years
) => {
  const monthlyRate = annualRate / 100 / 12; // 月投资回报率
  const totalMonths = years * 12; // 总月份

  // 现值复利计算 (当前储蓄的未来价值)
  const currentSavingsFutureValue =
    currentSavings * Math.pow(1 + monthlyRate, totalMonths);

  // 年金终值计算 (每月定投的未来价值)
  const annuityFutureValue = monthlyContribution *
    ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);

  // 总退休金
  const totalSavings = currentSavingsFutureValue + annuityFutureValue;

  // 总投入本金
  const totalPrincipal = currentSavings + monthlyContribution * totalMonths;

  // 总收益
  const totalEarnings = totalSavings - totalPrincipal;

  return {
    currentSavings: parseFloat(currentSavings.toFixed(2)),
    monthlyContribution: parseFloat(monthlyContribution.toFixed(2)),
    annualRate: parseFloat(annualRate.toFixed(2)),
    years: parseInt(years),
    totalSavings: parseFloat(totalSavings.toFixed(2)),
    totalPrincipal: parseFloat(totalPrincipal.toFixed(2)),
    totalEarnings: parseFloat(totalEarnings.toFixed(2))
  };
};

module.exports = {
  calculateMortgage,
  calculateCompoundInterest,
  calculateRetirementSavings
};
