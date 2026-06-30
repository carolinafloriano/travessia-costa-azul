/* ===== SORTABLE TABLE ===== */
(function () {
  const table  = document.getElementById('resultsTable');
  const tbody  = table?.querySelector('tbody');
  const search = document.getElementById('tableSearch');
  const filter = document.getElementById('classFilter');
  if (!table || !tbody) return;

  let sortCol = -1;
  let sortDir = 1; // 1 = asc, -1 = desc

  /* Cache all rows once */
  const allRows = () => Array.from(tbody.querySelectorAll('tr'));

  /* ---- SORT ---- */
  table.querySelectorAll('thead th[data-sort]').forEach((th) => {
    th.style.cursor = 'pointer';
    th.setAttribute('title', 'Clique para ordenar');
    th.innerHTML += ' <span class="sort-icon" aria-hidden="true">⇅</span>';

    th.addEventListener('click', () => {
      const col = +th.dataset.sort;
      if (sortCol === col) {
        sortDir *= -1;
      } else {
        sortCol = col;
        sortDir = 1;
      }

      /* Update header icons */
      table.querySelectorAll('thead th').forEach((h) => {
        h.classList.remove('sort-asc', 'sort-desc');
        const icon = h.querySelector('.sort-icon');
        if (icon) icon.textContent = '⇅';
      });
      th.classList.add(sortDir === 1 ? 'sort-asc' : 'sort-desc');
      const icon = th.querySelector('.sort-icon');
      if (icon) icon.textContent = sortDir === 1 ? '▲' : '▼';

      sortRows();
    });
  });

  function cellValue(row, idx) {
    const cell = row.cells[idx];
    return cell ? (cell.dataset.value ?? cell.textContent.trim()) : '';
  }

  function sortRows() {
    const rows = allRows();
    rows.sort((a, b) => {
      const va = cellValue(a, sortCol);
      const vb = cellValue(b, sortCol);
      const na = parseFloat(va.replace(',', '.'));
      const nb = parseFloat(vb.replace(',', '.'));
      if (!isNaN(na) && !isNaN(nb)) return (na - nb) * sortDir;
      return va.localeCompare(vb, 'pt') * sortDir;
    });
    rows.forEach((r) => tbody.appendChild(r));
    reindexPositions();
  }

  /* ---- SEARCH ---- */
  function applyFilters() {
    const q   = (search?.value ?? '').toLowerCase();
    const cls = filter?.value ?? '';
    allRows().forEach((row) => {
      const text = row.textContent.toLowerCase();
      const rowCls = row.dataset.class ?? '';
      const matchQ   = !q   || text.includes(q);
      const matchCls = !cls || rowCls === cls;
      row.style.display = matchQ && matchCls ? '' : 'none';
    });
    reindexPositions();
  }

  search?.addEventListener('input',  applyFilters);
  filter?.addEventListener('change', applyFilters);

  /* ---- RE-INDEX visible positions after sort/filter ---- */
  function reindexPositions() {
    const medals = ['🥇', '🥈', '🥉'];
    let pos = 1;
    allRows().forEach((row) => {
      if (row.style.display === 'none') return;
      const posCell = row.querySelector('.col-pos');
      if (posCell) {
        posCell.innerHTML = medals[pos - 1]
          ? `<span class="pos-medal" title="Posição ${pos}">${medals[pos - 1]}</span>`
          : `<strong>${pos}</strong>`;
      }
      pos++;
    });
  }

  reindexPositions();
})();
