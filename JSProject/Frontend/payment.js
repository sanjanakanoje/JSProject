// Load total amount
document.addEventListener("DOMContentLoaded", () => {
  const total = localStorage.getItem("total") || 0;
  document.getElementById("amount").innerText = total;
});

function payNow() {
  const msg = document.getElementById("msg");

  const card = document.getElementById("card").value;
  const name = document.getElementById("name").value;
  const expiry = document.getElementById("expiry").value;
  const cvv = document.getElementById("cvv").value;

  if (!card || !name || !expiry || !cvv) {
    msg.innerText = "Please fill all details!";
    msg.style.color = "red";
    return;
  }

  // Fake delay
  msg.innerText = "Processing payment...";
  msg.style.color = "yellow";

  setTimeout(() => {
    msg.innerText = "✅ Payment Successful!";
    msg.style.color = "lightgreen";

    localStorage.removeItem("total");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);

  }, 2000);
}