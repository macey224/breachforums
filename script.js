
document.addEventListener("DOMContentLoaded", () => {
  const table = document.querySelector("#incident-table");
  if (!table) return;

  const body = table.tBodies[0];
  const rows = Array.from(body.rows);

  const search = document.querySelector("#search-input");
  const yearFilter = document.querySelector("#year-filter");
  const clearButton = document.querySelector("#clear-filters");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty-state");

  // Build year choices from the archive itself.
  [...new Set(rows.map(row => row.dataset.year).filter(Boolean))]
    .sort((a, b) => Number(b) - Number(a))
    .forEach(year => {
      const option = document.createElement("option");
      option.value = year;
      option.textContent = year;
      yearFilter.append(option);
    });

  function applyFilters() {
    const term = search.value.trim().toLocaleLowerCase();
    const year = yearFilter.value;
    let visible = 0;

    rows.forEach(row => {
      const matchesText = row.textContent
        .toLocaleLowerCase()
        .includes(term);

      const matchesYear =
        !year || row.dataset.year === year;

      const show = matchesText && matchesYear;

      row.hidden = !show;

      if (show) visible += 1;
    });

    count.textContent =
      `${visible.toLocaleString()} of ${rows.length.toLocaleString()} incidents`;

    empty.hidden = visible !== 0;
    table.hidden = visible === 0;
  }

  search.addEventListener("input", applyFilters);
  yearFilter.addEventListener("change", applyFilters);

  clearButton.addEventListener("click", () => {
    search.value = "";
    yearFilter.value = "";

    applyFilters();
    search.focus();
  });

  applyFilters();
});
