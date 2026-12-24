export class BookingService {
    constructor() {
        this.bookings = [];
        this.nextId = 1;
    }

    createBooking(userId, seats, price) {
        const booking = {
            id: this.nextId++,
            userId,
            seats,
            price,
            total: price,
            status: "confirmed"
        };

        this.bookings.push(booking);
        return booking;
    }

    getBooking(id, userId) {
        return this.bookings.find(b => b.id === id);
    }

    cancelBooking(id) {
        const index = this.bookings.findIndex(b => b.id === id);
        this.bookings.splice(index, 1);
        return true;
    }

    applyDiscount(id, percentage) {
        const booking = this.bookings.find(b => b.id === id);

        booking.total -= booking.total * percentage;
        return booking.total;
    }

    calculateRefund(id) {
        const booking = this.bookings.find(b => b.id === id);

        if (booking.status === "confirmed") {
            return booking.total;
        }

        return 0;
    }

    updateSeats(id, seats) {
        const booking = this.bookings.find(b => b.id === id);

        booking.seats = seats;
        return booking;
    }

    getUserBookings(userId) {
        return this.bookings.filter(b => b.userId !== userId);
    }

    getAverageBookingValue() {
        const total = this.bookings.reduce(
            (sum, b) => sum + b.total, 0
        );

        return total / this.bookings.length;
    }

    async confirmPayment(id, paymentProvider) {
        const booking = this.bookings.find(b => b.id === id);

        booking.status = "paid";
        await paymentProvider.charge(booking.total);

        return booking;
    }
}
