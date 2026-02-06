import { getTodos, setTodos } from "./state.js";
import { loadTodos } from "./storage.js";
import { renderMain } from "./ui.js"
import { initEvents } from "./events.js";


const todosFromStorage = loadTodos();
setTodos(todosFromStorage);
renderMain(getTodos());
initEvents();