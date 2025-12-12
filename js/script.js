let todos = [];

const input = document.getElementById("todo-input");
const date = document.getElementById("todo-date");
const addBtn = document.getElementById("add-todo-btn");
const list = document.getElementById("todo-list");
const clearBtn = document.getElementById("delete-completed-btn");
const filterBtn = document.getElementById("filter-btn");

let filterMode = "all"; 

addBtn.onclick = () => {
    if (input.value === "") return;

    todos.push({
        text: input.value,
        date: date.value
    });

    input.value = "";
    date.value = "";

    showTodos();
};


function showTodos() {
    list.innerHTML = "";

    const today = new Date().toISOString().split("T")[0];

    let filtered = todos;

    if (filterMode === "today") {
        filtered = todos.filter(t => t.date === today);
    } else if (filterMode === "upcoming") {
        filtered = todos.filter(t => t.date > today);
    }

    filtered.forEach((item, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div>
                <div class="todo-text">${item.text}</div>
                <div class="todo-date">${item.date}</div>
            </div>
            <button class="delete-btn" onclick="removeTodo(${i})">✕</button>

        `;
        list.appendChild(li);
    });
}


function removeTodo(i) {
    todos.splice(i, 1);
    showTodos();
}


clearBtn.onclick = () => {
    todos = [];
    showTodos();
};


filterBtn.onclick = () => {
    if (filterMode === "all") {
        filterMode = "today";
        filterBtn.innerText = "Filter: Today";
    } 
    else if (filterMode === "today") {
        filterMode = "upcoming";
        filterBtn.innerText = "Filter: Upcoming";
    } 
    else {
        filterMode = "all";
        filterBtn.innerText = "Filter: All";
    }

    showTodos();
};
