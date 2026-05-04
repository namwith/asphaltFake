export class StateMachine {
  constructor(initialState) {
    this.state = initialState;
    this.timer = 0;
  }

  change(newState) {
    if (this.state !== newState) {
      this.state = newState;
      this.timer = 0;
    }
  }

  update(dt) {
    this.timer += dt;
  }

  is(state) {
    return this.state === state;
  }
}
