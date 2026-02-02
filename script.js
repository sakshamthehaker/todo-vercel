const input = document.getElementById("todoInput");
const addButton = document.getElementById("addBtn");
const todoList = document.getElementById("ToDos");

addButton.addEventListener("click", addTodo);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

function addTodo() {
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  const todoItem = document.createElement("div");
  todoItem.className = "todo-item";

  const taskText = document.createElement("span");
  taskText.innerText = task;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", function () {
    todoItem.remove();
  });

  todoItem.appendChild(taskText);
  todoItem.appendChild(deleteBtn);
  todoList.appendChild(todoItem);

  input.value = "";
}
