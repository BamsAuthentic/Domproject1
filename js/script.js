/*
// Sélection du prix total
const totalPriceEl = document.querySelector(".total");

// Fonction pour recalculer le prix total
function updateTotalPrice() {
  let total = 0;
  document.querySelectorAll(".card-body").forEach(card => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });
  totalPriceEl.textContent = `${total} $`;
}

// Gestion des boutons + et -
document.querySelectorAll(".fa-plus-circle").forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotalPrice();
  });
});

document.querySelectorAll(".fa-minus-circle").forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    let qty = parseInt(quantityEl.textContent);
    if (qty > 0) {
      quantityEl.textContent = qty - 1;
      updateTotalPrice();
    }
  });
});

// Suppression d'un article
document.querySelectorAll(".fa-trash-alt").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotalPrice();
  });
});

// Bouton cœur (like)
document.querySelectorAll(".fa-heart").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});

// Initialisation du prix total
updateTotalPrice();
*/