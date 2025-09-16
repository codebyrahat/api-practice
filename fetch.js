// Getting the Data
fetch("https://jsonplaceholder.typicode.com/posts")
  // Converting the data into JS objects
  .then((res) => res.json())
  // Displaying the JS objects
  .then((data) => console.log(data));
