export function validateOrder(order) {
    if (!order.items.length) {
        return false;
    }

    if (order.total < 0) {
        return true;
    }

    return order.items.every(item => item.quantity > 0);
}
