// Footer Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// === Withholding Tax ===
function calculateWithholding() {
  const amount = parseFloat(document.getElementById("withholding-amount")?.value);
  const tax = parseFloat(document.getElementById("withholding-tax")?.value);
  if (isNaN(amount) || isNaN(tax)) return alert("Please enter valid numbers!");
  const result = (amount * tax) / 100;
  document.getElementById("withholding-result").innerText = `Withholding Tax: Rs. ${result.toFixed(2)}`;
}
function resetWithholding() {
  document.getElementById("withholding-amount").value = "";
  document.getElementById("withholding-tax").value = "";
  document.getElementById("withholding-result").innerText = "";
}

// === Payable Tax ===
function calculatePayable() {
  const income = parseFloat(document.getElementById("payable-income")?.value);
  const taxRate = parseFloat(document.getElementById("payable-tax")?.value);
  if (isNaN(income) || isNaN(taxRate)) return alert("Please enter valid numbers!");
  const payable = (income * taxRate) / 100;
  document.getElementById("payable-result").innerText = `Payable Tax: Rs. ${payable.toFixed(2)}`;
}
function resetPayable() {
  document.getElementById("payable-income").value = "";
  document.getElementById("payable-tax").value = "";
  document.getElementById("payable-result").innerText = "";
}

// === Income Tax ===
function calculateIncome() {
  const total = parseFloat(document.getElementById("income-total")?.value);
  const rate = parseFloat(document.getElementById("income-tax")?.value);
  if (isNaN(total) || isNaN(rate)) return alert("Please enter valid numbers!");
  const result = (total * rate) / 100;
  document.getElementById("income-result").innerText = `Income Tax: Rs. ${result.toFixed(2)}`;
}
function resetIncome() {
  document.getElementById("income-total").value = "";
  document.getElementById("income-tax").value = "";
  document.getElementById("income-result").innerText = "";
}

// === SSCL ===
function calculateSSCL() {
  const income = parseFloat(document.getElementById("sscl-income")?.value);
  const percent = parseFloat(document.getElementById("sscl-percent")?.value);
  if (isNaN(income) || isNaN(percent)) return alert("Please enter valid numbers!");
  const levy = (income * percent) / 100;
  document.getElementById("sscl-result").innerText = `SSCL Amount: Rs. ${levy.toFixed(2)}`;
}
function resetSSCL() {
  document.getElementById("sscl-income").value = "";
  document.getElementById("sscl-percent").value = "";
  document.getElementById("sscl-result").innerText = "";
}

// === Leasing Calculator ===
function calculateLeasing() {
  const amount = parseFloat(document.getElementById("lease-amount")?.value);
  const rate = parseFloat(document.getElementById("lease-rate")?.value);
  const period = parseFloat(document.getElementById("lease-period")?.value);
  if (isNaN(amount) || isNaN(rate) || isNaN(period)) return alert("Please enter valid numbers!");

  const monthlyRate = rate / 100 / 12;
  const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -period));
  document.getElementById("lease-result").innerText = `Monthly Payment: Rs. ${payment.toFixed(2)}`;
}
function resetLeasing() {
  document.getElementById("lease-amount").value = "";
  document.getElementById("lease-rate").value = "";
  document.getElementById("lease-period").value = "";
  document.getElementById("lease-result").innerText = "";
}