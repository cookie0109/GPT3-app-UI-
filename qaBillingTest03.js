export function calculateTotal(items, discount) {
    let total = 0;
    for (const item of items) {
        total += item.price * item.quantity;
    }
    return total + discount;
}
