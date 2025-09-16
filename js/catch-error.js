// Getting  api using normal function

// function loadData() {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => console.log(Object.keys(data[0])))
//     .catch((error) => console.error("error is", error));
// }
// loadData();

// Getting api using arrow function
// const loadData = () => {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => console.log(data))
//     .catch((error) => console.error("Error is:", error));
// };
// loadData();

// getting api using async await

const loadData = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(Object.keys(data[0]));
  } catch (error) {
    console.log("Data Load Error");
  }
};
loadData();
