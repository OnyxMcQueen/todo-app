import { getTodos, setTodos } from "./state.js";
import { loadTodos } from "./storage.js";
import { renderMain } from "./ui.js"
import { initEvents } from "./events.js";

import "../css/index.css";


const todosFromStorage = loadTodos();
setTodos(todosFromStorage);
renderMain(getTodos());
initEvents();