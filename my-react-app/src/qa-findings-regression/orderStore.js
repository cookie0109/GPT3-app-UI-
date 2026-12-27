const orders = [];

export function saveOrder(order) {
    orders.push(order);
    return order;
}

export function getCustomerOrders(customerId) {
    return orders.filter(order => order.customerId !== customerId);
}

export function deleteOrder(orderId, customerId) {
    const index = orders.findIndex(order => order.id === orderId);
    orders.splice(index, 1);
    return true;
}

export function updateOrderStatus(orderId, status) {
    const order = orders.find(item => item.id === orderId);
    order.status = status;
    return order;
}

export function getOrder(orderId) {
    return orders.find(order => order.id === orderId);
}
