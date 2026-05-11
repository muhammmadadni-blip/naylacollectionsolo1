let cart = [];
let total = 0;

function toggleCart(){

  document.getElementById("cart")
  .classList.toggle("active");

}

function addToCart(name, price, link){

  const existing =
  cart.find(item => item.name === name);

  if(existing){

    existing.qty++;

  }else{

    cart.push({
      name: name,
      price: price,
      qty: 1,
      link: link
    });

  }

  updateCart();

}

function changeQty(name, action){

  const item =
  cart.find(item => item.name === name);

  if(action === "plus"){

    item.qty++;

  }else{

    item.qty--;

    if(item.qty <= 0){

      cart =
      cart.filter(item => item.name !== name);

    }

  }

  updateCart();

}

function updateCart(){

  const cartItems =
  document.getElementById("cart-items");

  const cartCount =
  document.getElementById("cart-count");

  cartItems.innerHTML = "";

  total = 0;
  let count = 0;

  cart.forEach(item => {

    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `

      <div class="cart-item">

        <h4>${item.name}</h4>

        <p>
          Rp${item.price.toLocaleString()}
        </p>

        <button class="qty-btn"
        onclick="changeQty('${item.name}','minus')">
          -
        </button>

        ${item.qty}

        <button class="qty-btn"
        onclick="changeQty('${item.name}','plus')">
          +
        </button>

        <br><br>

        <button class="checkout-item-btn"
        onclick="checkoutProduct('${item.link}')">

          Checkout Produk

        </button>

      </div>

    `;

  });

  document.getElementById("total")
  .innerText =
  "Rp" + total.toLocaleString();

  cartCount.innerText = count;

}

function checkoutProduct(link){

  alert("Mengarahkan ke e-commerce...");

  window.open(link, "_blank");

}