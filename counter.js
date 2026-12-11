function updateCounter(todos) {
  const remaining = todos.filter((t) => !t.done).length;
  document.getElementById("counter").textContent = `${remaining} left`;
}
