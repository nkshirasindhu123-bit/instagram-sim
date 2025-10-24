document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const timestamp = new Date().toLocaleString();
  let attempts = JSON.parse(localStorage.getItem("instagramAttempts") || "[]");
  attempts.push({ username, password, timestamp });
  localStorage.setItem("instagramAttempts", JSON.stringify(attempts));
  alert("Login failed. Please check your credentials.");
  window.location.href = "https://www.instagram.com/accounts/login/";
});