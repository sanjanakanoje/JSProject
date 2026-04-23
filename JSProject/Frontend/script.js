// ===== DOM LOAD =====
document.addEventListener("DOMContentLoaded", () => {
  loadMenu();

  let index = 0;
  const slides = document.querySelectorAll(".slide");

  function showSlide(i){
    slides.forEach(s => s.classList.remove("active"));
    slides[i].classList.add("active");
  }

  function nextSlide(){
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  setInterval(nextSlide, 4000);


  // ✅ CHECK LOGIN USER
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    document.querySelector(".auth-buttons").innerHTML = `
      <span style="color:white;">👋 ${user.email}</span>
      <button onclick="logout()" class="order-btn-main">Logout</button>
      <button onclick="orderOnline()" class="order-btn-main">Order Online</button>
    `;
  }


  function showSlide(i){
    slides.forEach(s => s.classList.remove("active"));
    if (slides[i]) slides[i].classList.add("active");
  }

  function nextSlide(){
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  setInterval(nextSlide, 4000);

  loadMenu();
});


// ===== GLOBAL =====
let allFoods = [];
let selectedFoods = {};


// ===== LOAD MENU =====
async function loadMenu() {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
  const data = await res.json();

  allFoods = data.meals;
  displayMenu(allFoods);
}


// ===== DISPLAY MENU =====
function displayMenu(meals) {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  meals.slice(0, 8).forEach(item => {
    menu.innerHTML += `
      <div class="card">
        <h3>${item.strMeal}</h3>
        <img src="${item.strMealThumb}" width="150">
      </div>
    `;
  });
}


// ===== NAVIGATION =====
function goToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function orderNow() {
  goToSection("menu-section");
}


// ===== CART =====
function orderOnline() {
  toggleCart(true);
  loadFoodItems();
}
// function orderOnline() {

//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     alert("❌ Please login first");
//     window.location.href = "login.html";
//     return;
//   }

//   toggleCart(true);
//   loadFoodItems();
// }


function loadFoodItems() {

  selectedFoods = {};

  const container = document.getElementById("food-list");
  container.innerHTML = "";

  allFoods.slice(0, 8).forEach((item, index) => {

    const price = Math.floor(Math.random() * 200 + 100);

    // store item
    selectedFoods[index] = {
      name: item.strMeal,
      price: price,
      qty: 1,
      selected: false
    };

    // ✅ UI WITH PRICE + CHECKBOX
    container.innerHTML += `
      <div class="food-card">

        <div class="food-left">
          <input type="checkbox" onchange="toggleItem(${index}, this)">
          
          <div>
            <h4>${item.strMeal}</h4>
            <p>₹${price}</p>
          </div>
        </div>

        <div class="food-right">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span id="qty-${index}">1</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>

      </div>
    `;
  });

  // reset total
  document.getElementById("total").innerText = "0";
}

// ===== SELECT =====
function toggleItem(i, checkbox) {
  selectedFoods[i].selected = checkbox.checked;
  calculateTotal();
}


// ===== QTY =====
function changeQty(i, val) {
  let item = selectedFoods[i];

  item.qty += val;
  if (item.qty < 1) item.qty = 1;

  document.getElementById(`qty-${i}`).innerText = item.qty;

  calculateTotal();
}


// ===== TOTAL =====
function calculateTotal() {
  let total = 0;

  Object.values(selectedFoods).forEach(item => {
    if (item.selected) {
      total += item.price * item.qty;
    }
  });

  document.getElementById("total").innerText = total;
}


// ===== POPUP =====
function toggleCart(forceOpen = null) {
  const cart = document.getElementById("cart-box");
  const overlay = document.getElementById("overlay");

  if (forceOpen === true) {
    cart.classList.remove("hidden");
    overlay.classList.remove("hidden");
  } else {
    cart.classList.add("hidden");
    overlay.classList.add("hidden");
  }
}


// ===== ORDER =====

// function placeOrder() {
//   let total = document.getElementById("total").innerText;

//   if (total == 0) {
//     alert("Please select items");
//     return;
//   }

//   // ✅ SAVE TOTAL
//   localStorage.setItem("total", total);

//   // ✅ GO TO PAYMENT PAGE
//   window.location.href = "payment.html";
// }
function placeOrder() {

  // ✅ CHECK LOGIN FIRST
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("❌ Please login first to place order");
    window.location.href = "login.html"; // redirect to login
    return;
  }

  // ✅ CHECK TOTAL
  let total = document.getElementById("total").innerText;

  if (total == 0) {
    alert("Please select items");
    return;
  }

  // ✅ SAVE TOTAL FOR PAYMENT
  localStorage.setItem("total", total);

  // ✅ REDIRECT TO PAYMENT
  window.location.href = "payment.html";
}

function goToLogin() {
  window.location.href = "login.html";
}

function goToRegister() {
  window.location.href = "register.html";
}


function logout() {
  localStorage.removeItem("user");
  alert("Logged out successfully");
  location.reload();
}