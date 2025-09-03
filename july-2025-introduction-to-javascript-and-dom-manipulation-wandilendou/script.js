
// Part 1: Variables & Conditionals

let price = 100;
let discountPercent = 25;

// Function to calculate discount (Part 2)
function calculateDiscount(price, discountPercent) {
  if (discountPercent >= 20) {
    return price - (price * discountPercent / 100);
  } else {
    return price; // no discount
  }
}

// =========================
// Part 2: Another Custom Function
// =========================
function displayDiscount() {
  let finalPrice = calculateDiscount(price, discountPercent);
  document.getElementById("discountResult").innerText =
    `Final price: $${finalPrice}`;
}

// Attach event to button
document.getElementById("discountBtn").addEventListener("click", displayDiscount);

// =========================
// Part 3: Loops
// =========================

// Example 1: For loop
function showNumbers() {
  let list = document.getElementById("numberList");
  list.innerHTML = ""; // clear list
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = `Number ${i}`;
    list.appendChild(li);
  }
}

// Example 2: While loop
function whileLoopExample() {
  let i = 0;
  while (i < 3) {
    console.log("While loop iteration:", i);
    i++;
  }
}

// Attach event to button
document.getElementById("loopBtn").addEventListener("click", () => {
  showNumbers();
  whileLoopExample();
});

// =========================
// Part 4: DOM Interactions
// =========================
function greetUser() {
  let name = document.getElementById("nameInput").value;
  if (name.trim() !== "") {
    document.getElementById("greeting").innerText = `Hello, ${name}!`;
  } else {
    document.getElementById("greeting").innerText = "Please enter your name.";
  }
}

document.getElementById("greetBtn").addEventListener("click", greetUser);
