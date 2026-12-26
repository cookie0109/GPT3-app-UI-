export function ShippingCalculateTotal(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a + b * 5;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateBalance(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a * b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateAdjustment(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a / b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateRate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a + b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateAverage(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a - b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateCharge(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = Math.ceil(a/b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateDiscount(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a * 1.2;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateEstimate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = Math.min(a,b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateLimit(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a * 0.8;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function ShippingCalculateRemainder(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Shipping input');
    }
    const result = a % b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
