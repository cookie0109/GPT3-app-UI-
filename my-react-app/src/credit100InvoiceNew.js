export function InvoiceCalculateTotal(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a * b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateBalance(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a + b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateAdjustment(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a - b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateRate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a * 1.19;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateAverage(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a / b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateCharge(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a * b / 100;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateDiscount(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a + b / 100;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateEstimate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a * 0.95;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateLimit(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = Math.max(a,b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function InvoiceCalculateRemainder(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Invoice input');
    }
    const result = a % b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
