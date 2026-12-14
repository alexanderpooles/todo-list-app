function enableDrag(list) {
  let dragged = null;
  list.addEventListener("dragstart", (e) => { dragged = e.target; });
  list.addEventListener("dragover", (e) => e.preventDefault());
  list.addEventListener("drop", (e) => {
    e.preventDefault();
    if (dragged && dragged !== e.target) {
      list.insertBefore(dragged, e.target);
    }
  });
}
