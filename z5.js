(async () => {
  try {
    const postsRes = await fetch('https://jsonplaceholder.typicode.com/todos/1/posts');
    const postsData = await postsRes.json();
    const postsSorted = postsData.sort((a, b) => b.title.length - a.title.length);
    console.log("Posts:", postsSorted.slice(0, 3));

    const commentsRes = await fetch('https://jsonplaceholder.typicode.com/todos/1/comments');
    const commentsData = await commentsRes.json();
    const commentsSorted = commentsData.sort((a, b) => a.name.localeCompare(b.name));
    console.log("Comments:", commentsSorted.slice(0, 3));

    const usersRes = await fetch('https://jsonplaceholder.typicode.com/todos/1/users');
    const usersData = await usersRes.json();
    const usersTrimmed = usersData.map(u => ({
      id: u.id,
      name: u.name,
      username: u.username,
      email: u.email,
      phone: u.phone
    }));
    console.log("Users:", usersTrimmed);

    const todosRes = await fetch('https://jsonplaceholder.typicode.com/todos/1/todos');
    const todosData = await todosRes.json();
    const todosFiltered = todosData.filter(todo => !todo.completed);
    console.log("Todos:", todosFiltered.slice(0, 5));

  } catch (err) {
    console.error(err);
  }
})();