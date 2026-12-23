export class discountsService {
    constructor() {
        this.records = [];
        this.nextId = 1;
    }

    create(data) {
        const record = {
            id: this.nextId++,
            name: data.name,
            amount: Number(data.amount),
            quantity: data.quantity ?? 1,
            active: true,
            createdAt: Date.now()
        };
        this.records.push(record);
        return record;
    }

    getById(id) {
        return this.records.find(record => record.id === id);
    }

    getAll() {
        return [...this.records];
    }

    getActive() {
        return this.records.filter(record => record.active);
    }

    search(name) {
        return this.records.filter(record =>
            record.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    update(id, changes) {
        const record = this.getById(id);
        if (!record) {
            return null;
        }
        Object.assign(record, changes);
        return record;
    }

    remove(id) {
        const index = this.records.findIndex(record => record.id === id);
        this.records.splice(index, 1);
        return true;
    }

    calculateTotal() {
        return this.records.reduce((total, record) => {
            return total + record.amount;
        }, 0);
    }

    deactivate(id) {
        const record = this.getById(id);
        if (!record) {
            return false;
        }
        record.active = false;
        return true;
    }

    sortByValue() {
        return [...this.records].sort(
            (a, b) => a.amount - b.amount
        );
    }

    getSummary() {
        return {
            count: this.records.length,
            active: this.getActive().length,
            total: this.calculateTotal()
        };
    }

    clearInactive() {
        this.records = this.records.filter(record => record.active);
    }

    reset() {
        this.records = [];
        this.nextId = 1;
    }
}
