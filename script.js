// Базовый класс
class Billing {
  constructor(amount) {
    this.amount = amount;
  }

  calculateTotal() {
    throw new Error('Метод calculateTotal должен быть реализован в наследнике');
  }
}

// Фиксированная оплата
class FixBilling extends Billing {
  calculateTotal() {
    return this.amount;
  }
}

// Почасовая оплата
class HourBilling extends Billing {
  constructor(amount, hours) {
    super(amount);
    this.hours = hours;
  }

  calculateTotal() {
    return this.amount * this.hours;
  }
}

// Оплата по количеству элементов
class ItemBilling extends Billing {
  constructor(amount, items) {
    super(amount);
    this.items = items;
  }

  calculateTotal() {
    return this.amount * this.items;
  }
}

// Примеры использования:
const fix = new FixBilling(1000);
console.log(fix.calculateTotal()); // 1000

const hour = new HourBilling(500, 8);
console.log(hour.calculateTotal()); // 4000

const items = new ItemBilling(200, 7);
console.log(items.calculateTotal()); // 1400