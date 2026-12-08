function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}
function loadTodos() {
  return JSON.parse(localStorage.getItem("todos") || "[]");
}
