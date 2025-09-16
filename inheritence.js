class addition {
  a;
  b;
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  add() {
    return this.a + this.b;
  }
}
class average extends addition {
  constructor(a, b) {
    super(a, b);
  }
  avg() {
    const avg = (this.a + this.b) / 2;
    return avg;
  }
}
const avg1 = new average(20, 20).avg();
console.log(avg1);
