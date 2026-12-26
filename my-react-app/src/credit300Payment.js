export function PaymentTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentDifference(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentAverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentPercentage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentDiscount(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * (1 - quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentCharge(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentRemaining(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentUnits(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.ceil(amount / Math.max(quantity, 1));
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentAdjustment(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentVariance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentRatio(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentGrowth(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = (amount - quantity) / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentWeightedValue(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentMargin(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = (amount - quantity) / Math.max(amount, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentTax(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentOverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentCapacity(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentRemainder(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount % Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentMinimum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.min(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentMaximum(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.max(amount, quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentCombined(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentRange(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentPositive(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.max(0, amount + quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentShortfall(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = Math.max(0, quantity - amount);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentScaled(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity / 10;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentNormalized(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount / Math.max(Math.abs(quantity), 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentDaily(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity / 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentMonthly(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity * 30;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentAnnual(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * quantity * 12;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function PaymentAdjustedTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Payment input');
  }
  const result = amount * (1 + quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
