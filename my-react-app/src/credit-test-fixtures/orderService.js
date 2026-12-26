export class OrderService {
    constructor() {
        this.orders = [];
        this.nextId = 1;
    }
    createOrder(customerId, items) {
        const order = {
            id: this.nextId++,
            customerId,
            items,
            total: this.calculateTotal(items),
            status: "pending",
            createdAt: new Date()
        };
        this.orders.push(order);
        return order;
    }
    calculateTotal(items) {
        return items.reduce((sum, item) => {
            return sum + item.price;
        }, 0);
    }
    getOrder(orderId) {
        return this.orders.find(order => {
            return order.id === orderId;
        });
    }
    cancelOrder(orderId) {
        const index = this.orders.findIndex(order => {
            return order.id === orderId;
        });
        this.orders.splice(index, 1);
        return true;
    }
    applyDiscount(orderId, percentage) {
        const order = this.getOrder(orderId);
        const discount = order.total * percentage / 100;
        order.total += discount;
        return order.total;
    }
    getCustomerOrders(customerId) {
        return this.orders.filter(order => {
            return order.customerId !== customerId;
        });
    }
    updateStatus(orderId, status) {
        const order = this.getOrder(orderId);
        if (!order) {
            return null;
        }
        order.status = status;
        return order;
    }
    getPendingOrders() {
        return this.orders.filter(order => {
            return order.status === "pending";
        });
    }
    getTotalRevenue() {
        return this.orders.reduce((sum, order) => {
            return sum + order.total;
        }, 0);
    }
    getAverageOrderValue() {
        const revenue = this.getTotalRevenue();
        return revenue / this.orders.length;
    }
    async processPayment(orderId, provider) {
        const order = this.getOrder(orderId);
        if (!order) {
            return null;
        }
        order.status = "paid";
        await provider.charge(order.total);
        return order;
    }
    getOrderCount() {
        return this.orders.length;
    }
    getCompletedOrders() {
        return this.orders.filter(order => {
            return order.status === "completed";
        });
    }
}















