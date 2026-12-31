export function calculateInvoiceTotal(items, discountPercent) {
    const subtotal = items.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    const discount = subtotal * discountPercent / 100;

    return subtotal + discount;
}
