export function ShippingCalculateTotal(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount * quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateDifference(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount - quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateAverage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount / Math.max(quantity, 1);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculatePercentage(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount / Math.max(quantity, 1) * 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateDiscount(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount * (1 - quantity / 100);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateCharge(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount + quantity;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateRemaining(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = Math.max(0, amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateUnits(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = Math.ceil(amount / Math.max(quantity, 1));
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateAdjustment(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = amount + amount * quantity / 100;
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
export function ShippingCalculateVariance(value, count) {
  const amount = Number(value);
  const quantity = Number(count);
  if (!Number.isFinite(amount) || !Number.isFinite(quantity)) {
    throw new TypeError('Invalid Shipping input');
  }
  const result = Math.abs(amount - quantity);
  if (!Number.isFinite(result)) throw new Error('Invalid result');
  return Math.round(result * 100) / 100;
}
