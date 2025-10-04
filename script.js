//step2
function addtask() {
  const input = document.getElementById("task-input");
  const task = input.value.trim(); // use .trim() to remove extra spaces

  if (task !== "") {
    // Create a new <li> element
    const li = document.createElement("li");

    // Set the text content
    li.textContent = "task";

    // Append to the task list
    const taskList = document.getElementById("task-list");
    taskList.appendChild(li);

    // Clear the input field
    input.value = "";
  } else {
    alert("Please enter a task.");
  }
}

