import "./style.css";
import { renderTodoForm } from "./todoForm/todoForm";
import { renderTodoList } from "./todoList/todoList";

async function renderTodos() {

  const app = document.querySelector("#app");
  app.innerHTML = "";

  app.appendChild(renderTodoForm());
  app.appendChild(await renderTodoList()); 

  
}

renderTodos();  

document.addEventListener("todoUpdated", renderTodos)