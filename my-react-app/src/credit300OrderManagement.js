export function OrderManagementTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementDifference(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementAverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementPercentage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementDiscount(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * (1 - quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementCharge(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementRemaining(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementUnits(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.ceil(amount / Math.max(quantity, 1));
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementAdjustment(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementVariance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementRatio(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementGrowth(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = (amount - quantity) / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementWeightedValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementMargin(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = (amount - quantity) / Math.max(amount, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementTax(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementOverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementCapacity(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementRemainder(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount % Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementMinimum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementMaximum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.max(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementCombined(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementRange(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementPositive(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.max(0, amount + quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementShortfall(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = Math.max(0, quantity - amount);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementScaled(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity / 10;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementNormalized(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount / Math.max(Math.abs(quantity), 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementDaily(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity / 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementMonthly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity * 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementAnnual(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * quantity * 12;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function OrderManagementAdjustedTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid OrderManagement input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
