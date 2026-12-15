const grid = document.getElementById("contribution-grid");

if (grid) {
  for (let index = 0; index < 130; index += 1) {
    const cell = document.createElement("i");
    const level = (index * 7 + index % 11) % 5;
    cell.className = level ? `level-${level}` : "";
    grid.appendChild(cell);
  }
}
