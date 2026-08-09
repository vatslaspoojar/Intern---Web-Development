/* GET HTML ELEMENTS */

const todoForm = document.getElementById("todoForm");

const todoInput = document.getElementById("todoInput");

const todoList = document.getElementById("todoList");

const taskCount = document.getElementById("taskCount");

const clearCompleted =
document.getElementById("clearCompleted");

const filterButtons =
document.querySelectorAll(".filter-btn");

/* APPLICATION STATE */

let todos =
JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

/* SAVE TO LOCAL STORAGE */

function saveTodos() {

localStorage.setItem(
    "todos",
    JSON.stringify(todos)
);

}

/* CREATE TASK */

todoForm.addEventListener(
"submit",
function (event) {

    event.preventDefault();

    const text =
        todoInput.value.trim();

    if (text === "") {
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();

    renderTodos();

    todoInput.value = "";

    todoInput.focus();
}

);

/* READ / DISPLAY TASKS */

function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos;

    if (currentFilter === "active") {

        filteredTodos = todos.filter(function (todo) {
            return !todo.completed;
        });

    } else if (currentFilter === "completed") {

        filteredTodos = todos.filter(function (todo) {
            return todo.completed;
        });

    } else {

        filteredTodos = todos;
    }


    if (filteredTodos.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = "No tasks found.";

        todoList.appendChild(emptyMessage);

    } else {

        filteredTodos.forEach(function (todo) {

            const li = document.createElement("li");

            li.className = "todo-item";

            li.dataset.id = todo.id;


            if (todo.completed) {
                li.classList.add("completed");
            }


            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.className = "todo-checkbox";

            checkbox.checked = todo.completed;

            checkbox.setAttribute(
                "aria-label",
                "Mark task as completed"
            );


            const text = document.createElement("span");

            text.className = "todo-text";

            text.textContent = todo.text;


            const actions = document.createElement("div");

            actions.className = "todo-actions";


            const editButton = document.createElement("button");

            editButton.type = "button";

            editButton.className = "edit-btn";

            editButton.dataset.action = "edit";

            editButton.textContent = "Edit";


            const deleteButton = document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "delete-btn";

            deleteButton.dataset.action = "delete";

            deleteButton.textContent = "Delete";


            actions.appendChild(editButton);

            actions.appendChild(deleteButton);


            li.appendChild(checkbox);

            li.appendChild(text);

            li.appendChild(actions);


            todoList.appendChild(li);
        });
    }

    updateTaskCount();
}

/* EVENT DELEGATION */

todoList.addEventListener("click", function (event) {

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    const id = Number(item.dataset.id);


    if (event.target.dataset.action === "delete") {

        deleteTodo(id);

        return;
    }


    if (event.target.dataset.action === "edit") {

        editTodo(id);

        return;
    }
});

/* CHECKBOX EVENT */

todoList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("todo-checkbox")) {
        return;
    }

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    const id = Number(item.dataset.id);

    toggleTodo(id);
});
/* DELETE TASK */

function deleteTodo(id) {

    todos = todos.filter(function (todo) {

        return todo.id !== id;
    });

    saveTodos();

    renderTodos();
}

/* DELETE TASK */

function deleteTodo(id) {

    todos = todos.filter(function (todo) {

        return todo.id !== id;
    });

    saveTodos();

    renderTodos();
}

/* FILTER BUTTONS */

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");
        });


        button.classList.add("active");


        currentFilter = button.dataset.filter;


        renderTodos();
    });
});

/* CLEAR COMPLETED */

clearCompleted.addEventListener("click", function () {

    todos = todos.filter(function (todo) {

        return !todo.completed;
    });


    saveTodos();

    renderTodos();
});

/* TASK COUNTER */

function updateTaskCount() {

    const activeTasks = todos.filter(function (todo) {

        return !todo.completed;

    }).length;


    if (activeTasks === 1) {

        taskCount.textContent = "1 task remaining";

    } else {

        taskCount.textContent =
            activeTasks + " tasks remaining";
    }
}

/* INITIAL DISPLAY */

renderTodos();
