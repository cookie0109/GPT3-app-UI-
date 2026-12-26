export function SubscriptionCalculateTotal(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a * 12;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateBalance(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a / 12;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateAdjustment(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a * b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateRate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a - b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateAverage(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a + b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateCharge(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a * 0.85;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateDiscount(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a / b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateEstimate(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a * b / 100;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateLimit(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = Math.max(a,b);
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
export function SubscriptionCalculateRemainder(value, count) {
    const a = Number(value);
    const b = Number(count);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError('Invalid Subscription input');
    }
    const result = a % b;
    if (!Number.isFinite(result)) throw new Error('Invalid result');
    return Math.round(result * 100) / 100;
}
