const tbody = document.querySelector('#dataTable tbody');
const totalSpan = document.getElementById('total');
const searchBox = document.getElementById('searchBox');

function render(rows) {
  tbody.innerHTML = '';
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = r.map(cell => `<td>${cell}</td>`).join('');
    tbody.appendChild(tr);
  });
  totalSpan.textContent = rows.length;
}

render(rawData);

searchBox.addEventListener('input', () => {
  const q = searchBox.value.toLowerCase();
  const filtered = rawData.filter(r => r.join(' ').toLowerCase().includes(q));
  render(filtered);
});