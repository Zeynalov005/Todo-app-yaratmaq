// 1. DOM Elementlərinin JS-də yaradılması
const container = document.createElement('div');
const title = document.createElement('h2');
title.innerText = "Todo siyahisi";

const form = document.createElement('form');
const input = document.createElement('input');
input.placeholder = "Metn daxil ele";

const addButton = document.createElement('button');
addButton.innerText = "Elave ele";
addButton.type = "submit";

const todoList = document.createElement('div');
todoList.style.marginTop = "20px";

// Elementləri səhifəyə (body-yə) birləşdiririk
form.append(input, addButton);
container.append(title, form, todoList);
document.body.append(container);

// 2. Formun Submit hadisəsi
form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const taskText = input.value.trim();

    
    if (taskText === "") {
        alert("Xana bos ola bilmez");
        return;
    }

    createTodoItem(taskText);
    input.value = ""; 
});

// 3. Yeni Todo elementi yaradan funksiya
function createTodoItem(text) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'todo-item';

    const span = document.createElement('span');
    span.innerText = text;

    const doneBtn = document.createElement('button');
    doneBtn.innerText = "Done";
    doneBtn.style.backgroundColor = "green";

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Delete";
    deleteBtn.style.backgroundColor = "#ff0303";
 
    doneBtn.addEventListener('click', () => {
        span.classList.toggle('done-text');
    });

    // Delete funksiyasi (silir)
    deleteBtn.addEventListener('click', () => {
        itemDiv.remove();
    });

    itemDiv.append(span, doneBtn, deleteBtn);
    todoList.appendChild(itemDiv);
}