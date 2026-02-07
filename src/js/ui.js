import "../css/ui.css";

const mainEl = document.querySelector("#view");

function clearMain(){
  mainEl.innerHTML = "";
}

function renderMain(todos){
  clearMain();
  if(todos.length === 0){
    renderEmptyState();
  } else {
    renderTodoList(todos);
  }
}

function renderEmptyState(){
  //Render "Looks Like You're All Caught Up For Now!" and append to mainEl
  mainEl.innerHTML = `
        <div class="empty-state">
        <p>Looks like you're all caught up 🎉</p>
      </div> `
}

function renderTodoList(todos){
  //Here is where we render each todo list item and append to mainEl
  const section = document.createElement("section");
  section.className = "todo-list";

  const joinedString = todos.map(({id, text, completed}) => {
    const itemClass = completed ? "todo-item completed" : "todo-item";
    const checkAttr = completed ? "checked" : "";

    return `<div data-id="${id}" class="${itemClass}">
          <input type="checkbox" ${checkAttr}>
          <span class="todo-text">${text}</span>

          <div class="todo-actions">
            <button class="todo-delete" type="button">Delete</button>
          </div>
        </div>`

  }).join("");

  section.innerHTML = joinedString;
  mainEl.appendChild(section);
}

function renderForm(){
  //This function renders the form that'll be attached to mainEl
  clearMain();
  const section = document.createElement("section");
  section.className = "todo-form";

  section.innerHTML = `       
        <h2 class="todo-form__title">Add A To-Do</h2>

        <form>
          <label class="todo-form__label" for="todo-text">To-Do</label>
          <input
            id="todo-text"
            name="todoText"
            class="todo-form__input"
            type="text"
            placeholder="e.g. Buy groceries"
            required
          />

          <div class="todo-form__actions">
            <button class="todo-form__save" type="submit">Save</button>
            <button class="todo-form__cancel" type="button">Cancel</button>
          </div>
        </form>`

  mainEl.appendChild(section);
}

export {
  renderMain,
  renderForm
}