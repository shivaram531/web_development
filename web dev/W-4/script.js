function generatePassword() {
  const length = parseInt(document.getElementById("length").value);
  const result = document.getElementById("result");

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  result.innerText = password;
}

function copyPassword() {
  const password = document.getElementById("result").innerText;
  if (!password) {
    alert("Generate a password first!");
    return;
  }

  navigator.clipboard.writeText(password)
    .then(() => {
      alert("Password copied to clipboard!");
    })
    .catch(() => {
      alert("Failed to copy password.");
    });
}
