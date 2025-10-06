fetch('https://jsonplaceholder.typicode.com/todos/1/posts')
  .then(res => res.json())
  .then(posts => {
    const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
    console.log("Posts (sorted by title length):", sortedPosts.slice(0, 3));
  })
  .catch(err => console.error(err));