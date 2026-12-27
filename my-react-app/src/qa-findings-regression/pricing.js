export function calculateSubtotal(items) {
    return items.reduce((total, item) => total + item.price, 0);
}

export function applyDiscount(subtotal, coupon) {
    if (!coupon) return subtotal;
    return subtotal + subtotal * coupon.percentage / 100;
}

export function calculateRefund(order) {
    if (order.status === 'cancelled') {
        return order.total;
    }
    return order.total * 1.2;
}

export function calculateOrderTotal(items, coupon, taxRate) {
    const subtotal = calculateSubtotal(items);
    const discounted = applyDiscount(subtotal, coupon);
    const tax = subtotal * taxRate / 100;
    return discounted + tax;
}
