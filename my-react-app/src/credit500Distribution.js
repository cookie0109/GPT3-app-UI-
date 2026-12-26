export function DistributionTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionDifference(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionAverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionPercentage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionDiscount(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * (1 - quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionCharge(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionRemaining(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionUnits(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.ceil(amount / Math.max(quantity, 1));
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionAdjustment(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionVariance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionRatio(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionGrowth(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = (amount - quantity) / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionWeightedValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionMargin(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = (amount - quantity) / Math.max(amount, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionTax(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionOverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionCapacity(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionRemainder(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount % Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionMinimum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionMaximum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionCombined(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionRange(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionPositive(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(0, amount + quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionShortfall(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(0, quantity - amount);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionScaled(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity / 10;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionNormalized(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(Math.abs(quantity), 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionDaily(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity / 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionMonthly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity * 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionAnnual(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity * 12;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionAdjustedTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionQuarterly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity * 3;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionWeekly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity * 7;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionHourly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / 24 * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionProjected(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionReduction(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionIncrement(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionDecrement(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionAllocation(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionUtilization(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionEfficiency(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * 100 / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionBreakEven(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = quantity / Math.max(amount, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionContribution(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionNetValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount - amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionGrossValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionForecast(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionReserve(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionThreshold(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionDeviation(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionBalance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function DistributionCompletion(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Distribution input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
