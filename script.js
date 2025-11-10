class Car {
  #brend;
  #model;
  #mileage;
  constructor(brend, model, mileage) {
    this.#brend = brend;
    this.#model = model;
    this.#mileage = mileage;
  }

  // Сеттер (устанавливает пробег новым значением)
  set mileage(mileage) {
    if (mileage < this.#mileage) {
      console.log('Пробег не может быть уменьшен!');
      return;
    }
    this.#mileage = mileage;
  }

  // Геттер (возвращает текущий пробег)
  get mileage() {
    return this.#mileage;
  }

  info() {
    console.log(`Марка машины:${this.#brend}, модель: ${this.#model}, пробег:${this.#mileage}`);
  }
}


// Пример использования:
const car = new Car('Toyota', 'Corolla', 50000);
car.info(); // Марка машины: Toyota, модель: Corolla, пробег: 50000

car.mileage = 55000; // корректное обновление пробега
console.log(car.mileage); // 55000

car.mileage = 40000; // пробег не может быть уменьшен!




