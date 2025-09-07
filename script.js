document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent page refresh
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("message").value.trim();
  let errorMsg = document.getElementById("errorMsg");

  // Clear old message
  errorMsg.textContent = "";
  errorMsg.style.color = "red";

  // Name validation (only alphabets and spaces)
  let namePattern = /^[A-Za-z ]+$/;
  if (!name.match(namePattern)) {
    errorMsg.textContent = "⚠️ Name should only contain letters (no numbers).";
    return;
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errorMsg.textContent = "⚠️ Please enter a valid email address.";
    return;
  }

  // Password validation: min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
  let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,}$/;

  if (!password.match(passwordPattern)) {
    errorMsg.textContent = "⚠️ Password must be at least 8 characters, include uppercase, lowercase, number, and special character.";
    return;
  }

  // Message validation
  if (message.length < 5) {
    errorMsg.textContent = "⚠️ Message should be at least 5 characters long.";
    return;
  }

  // ✅ If all checks pass
  errorMsg.style.color = "green";
  errorMsg.textContent = "✅ Form submitted successfully!";
  document.getElementById("contactForm").reset();
});
