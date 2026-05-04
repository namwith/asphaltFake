import { Car } from "./Car.js";

export class PlayerCar extends Car {
  constructor(id, x, y, type) {
    super(id, x, y, type);
  }

  update(inputSystem, dt) {
    // Lấy input từ bàn phím
    let input = inputSystem.get();

    // Gọi lên lớp cha để áp dụng vật lý
    this.applyInputs(input, dt);
  }
}
