export function AssetManagementTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementDifference(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementAverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementPercentage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementDiscount(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * (1 - quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementCharge(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementRemaining(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementUnits(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.ceil(amount / Math.max(quantity, 1));
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementAdjustment(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementVariance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementRatio(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementGrowth(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = (amount - quantity) / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementWeightedValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementMargin(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = (amount - quantity) / Math.max(amount, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementTax(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementOverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementCapacity(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementRemainder(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount % Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementMinimum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementMaximum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementCombined(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementRange(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementPositive(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(0, amount + quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementShortfall(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(0, quantity - amount);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementScaled(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity / 10;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementNormalized(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(Math.abs(quantity), 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementDaily(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity / 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementMonthly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity * 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementAnnual(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity * 12;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementAdjustedTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementQuarterly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity * 3;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementWeekly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity * 7;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementHourly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / 24 * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementProjected(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementReduction(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementIncrement(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementDecrement(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementAllocation(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementUtilization(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementEfficiency(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * 100 / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementBreakEven(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = quantity / Math.max(amount, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementContribution(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementNetValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount - amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementGrossValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementForecast(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementReserve(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementThreshold(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementDeviation(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementBalance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function AssetManagementCompletion(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid AssetManagement input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
