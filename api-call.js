const { use } = require("react");

function getApi() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => applyDataFromApi(data));
}
function applyDataFromApi(data) {
  const ul = document.getElementById("user-list");
  for (const user of data) {
    const li = document.createElement("li");
    li.innerText = `The user Email is: ${user.email}`;
    ul.appendChild(li);
  }
}
