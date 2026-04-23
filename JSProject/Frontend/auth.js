// ===== REGISTER =====
function register() {
  const msg = document.getElementById("msg");

  fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    msg.innerText = data.message;

    if (data.message === "Registered successfully") {
      msg.style.color = "green";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
    } else {
      msg.style.color = "red";
    }
  })
  .catch(() => {
    msg.innerText = "Server not running!";
    msg.style.color = "red";
  });
}


// ===== LOGIN =====
function login() {
  const msg = document.getElementById("msg");

  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    msg.innerText = data.message;

    if (data.message === "Login success") {
      msg.style.color = "green";

      localStorage.setItem("user", JSON.stringify(data.user));

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      msg.style.color = "red";
    }
  })
  .catch(() => {
    msg.innerText = "Server not running!";
    msg.style.color = "red";
  });
}