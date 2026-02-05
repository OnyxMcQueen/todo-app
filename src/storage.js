function loadTodos(){
  return JSON.parse(localStorage.getItem("todos")) || [];
}

function saveTodos(todos){
  localStorage.setItem("todos", JSON.stringify(todos));
  return true;
}

export {
  loadTodos,
  saveTodos
}