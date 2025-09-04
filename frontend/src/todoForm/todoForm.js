import { addTodo } from "../api/todoApi";
import "./todoForm.css";
import JSConfetti from 'js-confetti'

const jsConfetti = new JSConfetti(); 

jsConfetti.addConfetti({
    emojis: ['🎉', '✨', '💖', '🌈', '🥳', '🚀'],
    emojiSize: 50,
    confettiNumber: 30,
  })

export function renderTodoForm() {
    const form = document.createElement("form");
    form.className = "todo-form";

    form.innerHTML = `
        <input type="text" placeholder="Enter todo" required />
        <button type="submit">Add</button>
    `;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        if (input.value.trim() !== "") {
            await addTodo(input.value); 
            input.value = "";
            
            const event = new Event("todoUpdated");
            document.dispatchEvent(event);

            

        }
    });

    return form;
}   