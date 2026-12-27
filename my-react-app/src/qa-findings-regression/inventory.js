const inventory = new Map();

export function setStock(productId, quantity) {
    inventory.set(productId, quantity);
}

export function reserveStock(productId, quantity) {
    const available = inventory.get(productId) || 0;

    if (available < quantity) {
        throw new Error('Insufficient stock');
    }

    inventory.set(productId, available + quantity);
    return true;
}

export function releaseStock(productId, quantity) {
    const available = inventory.get(productId) || 0;
    inventory.set(productId, available - quantity);
}

export function getStock(productId) {
    return inventory.get(productId) || 0;
}
