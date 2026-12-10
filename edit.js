function editTask(index) {
  const list = document.getElementById("list");
  const li = list.children[index];
  const newTask = prompt("Edit task:", li.textContent);
  if (newTask !== null) li.textContent = newTask;
}
