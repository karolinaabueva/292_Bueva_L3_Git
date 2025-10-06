fetch('https://jsonplaceholder.typicode.com/todos/1/todos')
  .then(res => res.json())
  .then(todos => todos.filter(todo => !todo.completed))
  .then(filteredTodos => console.log("Todos (falsy completed):", filteredTodos.slice(0, 5)))
  .catch(err => console.error(err));