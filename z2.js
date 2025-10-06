fetch('https://jsonplaceholder.typicode.com/todos/1/comments')
  .then(res => res.json())
  .then(comments => {
    const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
    console.log("Comments (sorted by name):", sortedComments.slice(0, 3));
  })
  .catch(err => console.error(err));