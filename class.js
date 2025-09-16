class addition {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  add() {
    const sum = this.a + this.b;
    return sum;
  }
}
const addition1 = new addition(10, 20).add();
console.log(addition1);

const add2 = new addition(30, 30).add();
console.log(add2);
