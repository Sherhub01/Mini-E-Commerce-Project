const cartItems = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <input type="number" value="${item.qty}" min="1"
          onchange="updateQty(${index}, this.value)">
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  // Discount logic
  let discount = total > 2000 ? total * 0.1 : 0;
  let finalTotal = total - discount;

  totalPriceEl.innerHTML = `
    Total: ₹${total}<br>
    Discount: ₹${discount}<br>
    <strong>Payable: ₹${finalTotal}</strong>
  `;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateQty(index, qty) {
  cart[index].qty = Number(qty);
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

renderCart();
