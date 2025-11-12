// Get all product cards
const productCards = document.querySelectorAll(".card-body .card");
const totalPriceElement = document.querySelector(".total");

// Initialize quantities object and liked items
let quantities = {};
let likedItems = {};

// Initialize the products
productCards.forEach((card, index) => {
  quantities[index] = 0;
  likedItems[index] = false;

  // Get elements
  const quantitySpan = card.querySelector(".quantity");
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const likeBtn = card.querySelector(".fa-heart");
  const unitPriceText = card.querySelector(".unit-price").textContent;
  const unitPrice = parseFloat(unitPriceText.replace(" $", ""));

  // Plus button event
  plusBtn.addEventListener("click", function () {
    quantities[index]++;
    quantitySpan.textContent = quantities[index];
    updateTotalPrice();
  });

  // Minus button event
  minusBtn.addEventListener("click", function () {
    if (quantities[index] > 0) {
      quantities[index]--;
      quantitySpan.textContent = quantities[index];
      updateTotalPrice();
    }
  });

  // Delete button event
  deleteBtn.addEventListener("click", function () {
    card.parentElement.style.display = "none";
    quantities[index] = 0;
    updateTotalPrice();
  });

  // Like button (heart) event
  likeBtn.addEventListener("click", function () {
    likedItems[index] = !likedItems[index];
    if (likedItems[index]) {
      likeBtn.style.color = "#e74c3c"; // Red color for liked
      likeBtn.classList.add("fas"); // Ensure it's filled
    } else {
      likeBtn.style.color = "black"; // Black color for unliked
      likeBtn.classList.remove("fas"); // Make it not filled
    }
  });
});

// Calculate and update total price
function updateTotalPrice() {
  let total = 0;

  productCards.forEach((card, index) => {
    // Check if product is visible (not deleted)
    if (card.parentElement.style.display !== "none") {
      const unitPriceText = card.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(unitPriceText.replace(" $", ""));
      const quantity = quantities[index];
      total += unitPrice * quantity;
    }
  });

  totalPriceElement.textContent = total + " $";
}
