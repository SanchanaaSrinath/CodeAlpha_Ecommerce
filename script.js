// FETCH PRODUCTS
fetch("http://localhost:3000/products")
.then(res => res.json())
.then(products => {

  let container = document.getElementById("products");

  if(container){
    products.forEach(p => {
      container.innerHTML += `
        <div class="card">
          <img src="${p.image}">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <a href="product.html?id=${p.id}">View</a>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      `;
    });
  }

  let cartDiv = document.getElementById("cart");
  let totalDiv = document.getElementById("total");

  if(cartDiv){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cart.forEach(id => {
      let product = products.find(p => p.id == id);
      if(product){
        total += product.price;
        cartDiv.innerHTML += `<p>${product.name} - ₹${product.price}</p>`;
      }
    });

    totalDiv.innerText = "Total: ₹" + total;
  }
});

// ADD TO CART
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

// ORDER
function placeOrder(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  fetch("http://localhost:3000/order", {
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ cart })
  });

  localStorage.removeItem("cart");
  alert("Order placed!");
}