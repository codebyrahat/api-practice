function getApi1() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => moveData(data));
}
function moveData(data) {
  const ul1 = document.getElementById("user-name");
  for (const user of data) {
    const li1 = document.createElement("li");
    li1.innerText = `The User Name is : ${user.username}`;
    ul1.appendChild(li1);
  }
}
// Second ul
function getApi2() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => moveData2(data));
}
function moveData2(data) {
  const ul2 = document.getElementById("user-email");
  for (const user of data) {
    const li2 = document.createElement("li");
    li2.innerText = `The User Email is : ${user.email}`;
    ul2.appendChild(li2);
  }
}
