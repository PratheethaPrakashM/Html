const taskListItems = document.getElementsByTagName("li");
const h5 = document.getElementsByTagName("h5");
if (taskListItems.length > 0) {
    h5[0].innerHTML = "Tasks To Be Done :"
} else {
    h5[0].innerHTML = "No Tasks Present!"
}

const inputField = document.getElementById("inputField");

const taskList = document.getElementById("taskList");

function handleAdd() {
    if (inputField.value.length > 2) {
        const li = document.createElement("li");
        li.setAttribute("class", "btn-group w-75 mb-1");

        const unCheckedButton = document.createElement("button");
        unCheckedButton.setAttribute("class", "btn btn-warning bi bi-circle col-1");

        const taskButton = document.createElement("input");
        taskButton.setAttribute("class", "btn btn-light col-9");
        taskButton.setAttribute("value", inputField.value);
        taskButton.setAttribute("readonly", "true");

        function handleSave() {
            editButton.setAttribute("class", "btn btn-primary bi bi-pencil col-1");
            editButton.removeEventListener("click", handleSave);
            editButton.addEventListener("click", handleEdit);
            taskButton.setAttribute("readonly", "true");
        }

        function handleEdit() {
            editButton.setAttribute("class", "btn btn-info bi bi-floppy col-1");
            editButton.removeEventListener("click", handleEdit);
            editButton.addEventListener("click", handleSave);
            taskButton.removeAttribute("readonly", "true");
        }

        const editButton = document.createElement("button");
        editButton.setAttribute("class", "btn btn-primary bi bi-pencil col-1");
        editButton.addEventListener("click", handleEdit);

        function handleDelete() {
            li.remove();
            if (taskListItems.length > 0) {
                h5[0].innerHTML = "Tasks To Be Done :"
            } else {
                h5[0].innerHTML = "No Tasks Present!"
            }
        }

        const deleteButton = document.createElement("button");
        deleteButton.setAttribute("class", "btn btn-danger bi bi-trash col-1");
        deleteButton.addEventListener("click", handleDelete);

        li.appendChild(unCheckedButton);
        li.appendChild(taskButton);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

        if (taskListItems.length > 0) {
            h5[0].innerHTML = "Tasks To Be Done :"
        } else {
            h5[0].innerHTML = "No Tasks Present!"
        }
        inputField.value = "";
    } else {
        alert("Maryadakk task enter cheyy");
    }
}

function handlePress(event) {
    if (event.key === "Enter") {
        handleAdd();
    }
}