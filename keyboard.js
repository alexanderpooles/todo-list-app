document.getElementById("task").addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.getElementById("task").blur();
});
