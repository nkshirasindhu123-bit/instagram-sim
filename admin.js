function adminLogin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;
  if (user === "bikash143" && pass === "tanu4426@") {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("dataScreen").style.display = "block";
    loadCredentials();
  } else {
    document.getElementById("error").style.display = "block";
  }
}
function loadCredentials() {
  const attempts = JSON.parse(localStorage.getItem("instagramAttempts") || "[]");
  const tbody = document.getElementById("credsTable").querySelector("tbody");
  tbody.innerHTML = "";
  attempts.forEach(attempt => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${attempt.username}</td><td>${attempt.password}</td><td>${attempt.timestamp}</td>`;
    tbody.appendChild(row);
  });
}
function clearData() {
  if (confirm("Are you sure?")) {
    localStorage.removeItem("instagramAttempts");
    loadCredentials();
  }
}