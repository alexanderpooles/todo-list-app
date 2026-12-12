function sortTodos(todos, by = "created") {
  return [...todos].sort((a, b) => {
    if (by === "alpha") return a.text.localeCompare(b.text);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
}
