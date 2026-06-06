const mainBalance = document.getElementById("main-balance");
const addMoneyBtn = document.getElementById("add-money-btn");
const amountBalance = document.getElementById("amount");
const pinNumber = document.getElementById("pin-number");
const backButton = document.getElementById("back-button");

// add money
addMoneyBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const amount = getValueById("amount");
  const pin = getValueById("pin-number");
  // const amount = parseInt(amountBalance.value);
  const convertedMainBalance = parseInt(mainBalance.innerText);
  // console.log(getValueById("pin-number"));

  if (pin === 1234) {
    const sum = convertedMainBalance + amount;
    mainBalance.innerText = sum;
    mainBalance.scrollIntoView({ behavior: "smooth" });
    pinNumber.value = "";
    amountBalance.value = "";
  } else {
    console.log(" pin is not Currect");
  }
});

function getValueById(id) {
  // const selectedElement = document.getElementById(id);
  // const value = selectedElement.value;
  // const convertedValue = Number(value);
  // return convertedValue;
  return parseInt(document.getElementById(id).value);
}
