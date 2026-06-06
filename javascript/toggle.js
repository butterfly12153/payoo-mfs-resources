//value parseFloat return function
function getInputValueById(id) {
  // const value = document.getElementById(id).value;
  // const convertedValue = parseFloat(value);
  // return convertedValue;
  return parseFloat(document.getElementById(id).value);
}

//innerText parseFloat return function
function getInnerTextById(id) {
  const value = document.getElementById(id).innerText;
  const convertedValue = parseFloat(value);
  return convertedValue;
}

// receive id and return value function
function setInnerTextByIdandValue(id, value) {
  document.getElementById(id).innerText = value;
}

// version 1.0
function handleToggle(id, status) {
  document.getElementById(id).style.display = status;
}

// version 2.0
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
