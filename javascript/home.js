// keep your code DRY = Don't Repeat Yourself
// log-out
document.getElementById("log-out").addEventListener("click", () => {
  window.location.href = "./login.html";
});

// main-menu
document.getElementById("main-menu").addEventListener("click", () => {
  window.location.href = "./home.html";
});

// Pick the element & add addEvenListener
const optionsContainer = document.getElementById("options-container");
for (const element of optionsContainer.children) {
  element.addEventListener("click", () => {
    // toggle function
    handleAdvancedToggle(element.dataset.formId);
  });
}

// toggle
const forms = document.getElementById("forms");
function handleAdvancedToggle(id) {
  for (const element of forms.children) {
    if (element.id === id) {
      element.style.display = "block";
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      element.style.display = "none";
    }
  }
}

// const addMoney = document.getElementById("add-money-option");
// const cashOut = document.getElementById("cashout");
// const transferMoney = document.getElementById("transfer-money");
// const getBonus = document.getElementById("get-bonus");
// const payBill = document.getElementById("pay-bill");
// const transactions = document.getElementById("transactions");

// addMoney.addEventListener("click", () => {
//   handleAdvancedToggle("add-money-form");
//   handleToggle("add-money-form", "block");
//   addMoneyForm.style.display = "block";
//   addMoneyForm.scrollIntoView({ behavior: "smooth", block: "start" });
//   cashOutForm.style.display = "none";
//   transferMoneyForm.style.display = "none";
//   getBonusForm.style.display = "none";
//   payBillForm.style.display = "none";
//   transactionsForm.style.display = "none";-----
// });

// cashOut.addEventListener("click", () => {
//   handleAdvancedToggle("cash-out-form");
// });

// transferMoney.addEventListener("click", () => {
//   handleAdvancedToggle("transfer-money-form");
// });

// getBonus.addEventListener("click", () => {
//   handleAdvancedToggle("get-bonus-form");
// });

// payBill.addEventListener("click", () => {
//   handleAdvancedToggle("pay-bill-form");
// });

// transactions.addEventListener("click", () => {
//   handleAdvancedToggle("transactions-form");
// });
