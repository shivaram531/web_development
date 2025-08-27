const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");

const currencyList = ["USD", "INR", "EUR", "GBP", "JPY", "CAD", "AUD"];

currencyList.forEach(curr => {
  const option1 = document.createElement("option");
  option1.value = curr;
  option1.textContent = curr;
  fromCurrency.appendChild(option1);

  const option2 = document.createElement("option");
  option2.value = curr;
  option2.textContent = curr;
  toCurrency.appendChild(option2);
});

// Default selections
fromCurrency.value = "USD";
toCurrency.value = "INR";

async function convertCurrency() {
  const amt = parseFloat(amount.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amt) || amt <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  result.textContent = "Converting...";

  try {
    // Replace with your actual API endpoint or use static rates for testing
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await response.json();

    const rate = data.rates[to];
    const converted = (amt * rate).toFixed(2);

    result.textContent = `${amt} ${from} = ${converted} ${to}`;
  } catch (error) {
    result.textContent = "Conversion failed. Please try again.";
    console.error(error);
  }
}
