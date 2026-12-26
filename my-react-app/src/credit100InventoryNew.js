export function InventoryCalculateTotal(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a * b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateBalance(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a - b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateAdjustment(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a + b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateRate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a / b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateAverage(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = Math.min(a,b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateCharge(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = Math.max(a,b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateDiscount(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a % b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateEstimate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a * 0.9;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateLimit(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a + b * 2;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InventoryCalculateRemainder(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Inventory input');
    }
    const result = a - b * 2;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
