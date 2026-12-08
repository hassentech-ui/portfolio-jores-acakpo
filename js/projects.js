document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const cards = grid.querySelectorAll(".project-card");
  cards.forEach((card) => {
    const status = card.getAttribute("data-status");
    if (status === "todo") {
      card.classList.add("project-todo");
    }
  });
});
