let todos = [];

function getTodos(){
  return [...todos];
}

function addTodo(text){
  const newTodo = {
    id: crypto.randomUUID(),
    text: text,
    completed: false
  }

  todos.push(newTodo);
}

function removeTodo(id){
  for(let i = 0; i < todos.length; i++){
    if(todos[i].id === id){
      todos.splice(i, 1);
      break;
    }
  }
}

function toggleTodoCompleted(id){
  for(let i = 0; i < todos.length; i++){
    if(todos[i].id === id){
      todos[i].completed = !todos[i].completed;
      break;
    }
  }
}

function setTodos(todosFromStorage){
  todos = todosFromStorage;
}

export {
  getTodos,
  addTodo,
  removeTodo,
  toggleTodoCompleted,
  setTodos
}