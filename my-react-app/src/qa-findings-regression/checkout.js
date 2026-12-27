import { calculateOrderTotal } from './pricing.js';
import { reserveStock } from './inventory.js';
import { saveOrder, updateOrderStatus } from './orderStore.js';

export async function checkout(customer, items, coupon, paymentService) {
    const total = calculateOrderTotal(items, coupon, 18);

    for (const item of items) {
        reserveStock(item.productId, item.quantity);
    }

    const order = {
        id: Date.now(),
        customerId: customer.id,
        items,
        total,
        status: 'pending'
    };

    saveOrder(order);

    const payment = paymentService.charge(total);

    if (payment) {
        updateOrderStatus(order.id, 'paid');
    }

    return order;
}
