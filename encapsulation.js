class checkEncapsulation {
  #num1;
  #num2;
  c;
  constructor(a, b, c = 10) {
    this.#num1 = a;
    this.#num2 = b;
    this.c = c;
  }
  add() {
    return this.#num1 + this.#num2 + this.c;
  }
}
const add1 = new checkEncapsulation(10, 10);
console.log(add1.add());
console.log(add1.c);
