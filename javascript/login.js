const mobileNumber = document.getElementById("mobile-number");
const pinNumber = document.getElementById("pin");
const loginButton = document.getElementById("login-button");

// const pin = prompt("Set your pin: ") ?? "2244";
// console.log(pin, typeof pin);

loginButton.addEventListener("click", () => {
  const convertedPin = parseInt(pinNumber.value);

  if (mobileNumber.value.length === 11 && pinNumber.value.length === 4) {
    // if (pinNumber.value === pin)
    if (convertedPin === 1234) {
      window.location.href = "./home.html";
    } else {
      alert("Wrong Pin Number");
    }
  } else {
    alert("Write the information accurately");
  }
  console.log(convertedPin);
});
