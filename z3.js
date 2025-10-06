fetch('https://jsonplaceholder.typicode.com/todos/1/users')
  .then(res => res.json())
  .then(users => users.map(u => ({
    id: u.id,
    name: u.name,
    username: u.username,
    email: u.email,
    phone: u.phone
  })))
  .then(trimmedUsers => console.log("Users (trimmed):", trimmedUsers))
  .catch(err => console.error(err));