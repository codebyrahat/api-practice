// Loading Data from api
function loadPosts() {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => displayPosts(data));
}
// Passing that data into another function
function displayPosts(posts) {
  const postContainer = document.getElementById("post-container");
  for (const post of posts) {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post-style");
    postDiv.innerHTML = `
        <h1> User: ${post.id} </h1>
        <h2> Title: ${post.title} </h2>
        <h3> Description: ${post.body} </h3>
        `;
    postContainer.appendChild(postDiv);
  }
}
// calling the display post function
loadPosts();
