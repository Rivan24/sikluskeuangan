let income = localStorage.getItem("income") || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

document.getElementById("income").value = income ? formatRupiah(income) : "";
render();

// konversi string dengan titik menjadi angka
function parseRupiah(value) {
  return Number(value.replace(/\./g, ""));
}

// format angka ke Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function saveIncome() {
  const input = document.getElementById("income").value;
  income = parseRupiah(input) || 0;
  localStorage.setItem("income", income);
  render();
}

function addExpense() {
  const name = document.getElementById("expenseName").value;
  const amount = parseRupiah(document.getElementById("expenseAmount").value);

  if (!name || !amount) return;

  expenses.push({ name, amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";

  render();
}

function render() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  let total = 0;
  expenses.forEach(e => {
    total += e.amount;
    list.innerHTML += `<li>${e.name} <span>${formatRupiah(e.amount)}</span></li>`;
  });

  document.getElementById("totalExpense").innerText = formatRupiah(total);
  document.getElementById("balance").innerText = formatRupiah(income - total);
}

function resetData() {
  if (confirm("Yakin mau reset semua data?")) {
    localStorage.clear();
    location.reload();
  }
}
