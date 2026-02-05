import { renderForm, renderMain } from "./ui.js";
import { addTodo, getTodos, removeTodo, toggleTodoCompleted } from "./state.js";
import { saveTodos } from "./storage.js";

function initEvents(){
  const addTodoBtn = document.querySelector("#add-todo-btn");
  if(!addTodoBtn) return;

  addTodoBtn.addEventListener("click", (e) => {
    renderForm();
  })

  const mainContainer = document.querySelector("#view");
  if(!mainContainer) return;

  mainContainer.addEventListener("click", (e) => {
    if(e.target.closest(".todo-form__cancel")) {
      renderMain(getTodos());
    } else if(e.target.closest(".todo-delete")) {
      const todoEl = e.target.closest(".todo-item");
      const id = todoEl.dataset.id;

      removeTodo(id);
      saveTodos(getTodos());
      renderMain(getTodos());
    } else if(e.target.matches('input[type="checkbox"]')){
      const todoEl = e.target.closest(".todo-item");
      const id = todoEl.dataset.id;

      toggleTodoCompleted(id);
      saveTodos(getTodos());
      renderMain(getTodos());
    }
  })

  mainContainer.addEventListener("submit", (e) => {
    e.preventDefault();
    if(!e.target.matches("form")) return;

    const input = e.target.querySelector("#todo-text");
    const cleanedInput = input.value.trim();

    if(cleanedInput.length === 0) return;

    addTodo(cleanedInput);
    saveTodos(getTodos());
    renderMain(getTodos());
  })
}

export {
  initEvents
}