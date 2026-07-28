(function () {

    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    let id = todos.length
        ? Math.max(...todos.map(todo => todo.id)) + 1
        : 1;

    function saveTodos() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    const todoContainer = document.getElementById("todo");

    const heading = document.createElement("h2");
    heading.textContent = "My Tasks";
    heading.className = "heading";

    const inputArea = document.createElement("div");
    inputArea.className = "input-area";

    const inputTask = document.createElement("input");
    inputTask.type = "text";
    inputTask.placeholder = "Enter task...";

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add";

    const todoList = document.createElement("div");
    todoList.className = "todo-list";

    inputArea.append(inputTask, addBtn);
    todoContainer.append(heading, inputArea, todoList);

    function render() {

        todoList.innerHTML = "";

        todos.forEach(renderTask);

    }

    function renderTask(todo) {

        const todoItem = document.createElement("div");
        todoItem.className = "todo-item";

        const p = document.createElement("p");
        p.textContent = todo.text;

        if (todo.done) {
            p.style.textDecoration = "line-through";
            p.style.opacity = "0.6";
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const doneBtn = document.createElement("button");
        doneBtn.textContent = todo.done ? "Undo" : "Done";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        doneBtn.className = "done";
        editBtn.className = "edit";
        deleteBtn.className = "delete";

        doneBtn.addEventListener("click", function () {

            todo.done = !todo.done;

            saveTodos();
            render();

        });

        editBtn.addEventListener("click", function () {

            if (todoItem.querySelector("input")) return;

            const editInput = document.createElement("input");
            editInput.value = todo.text;

            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Save";
            saveBtn.className = "save";

            p.replaceWith(editInput);

            actions.prepend(saveBtn);

            editInput.focus();

            saveBtn.addEventListener("click", function () {

                const updated = editInput.value.trim();

                if (!updated) return;

                todo.text = updated;

                saveTodos();
                render();

            });

        });

        deleteBtn.addEventListener("click", function () {

            const index = todos.findIndex(t => t.id === todo.id);

            if (index !== -1) {

                todos.splice(index, 1);

                saveTodos();

                render();

            }

        });

        actions.append(doneBtn, editBtn, deleteBtn);

        todoItem.append(p, actions);

        todoList.append(todoItem);

    }

    function addTodo() {

        const task = inputTask.value.trim();

        if (!task) return;

        todos.unshift({
            id: id++,
            text: task,
            done: false
        });

        saveTodos();

        inputTask.value = "";
        inputTask.focus();

        render();

    }

    addBtn.addEventListener("click", addTodo);

    inputTask.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {
            addTodo();
        }

    });

    render();

})();