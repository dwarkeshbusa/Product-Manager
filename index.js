let products = JSON.parse(localStorage.getItem("products")) || [];

// Add Product
document.getElementById("productForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let title = document.getElementById("title").value;
  let price = document.getElementById("price").value;
  let image = document.getElementById("image").value;
  let category = document.getElementById("category").value;

  if (!title || !price) {
    alert("Title and Price required");
    return;
  }

  let product = {
    id: Date.now(),
    title,
    price: Number(price),
    image,
    category
  };

  products.push(product);
  saveData();
  displayProducts(products);

  // Clear fields
  this.reset();
});

// Save to localStorage
function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Display Products
function displayProducts(data) {
  let container = document.getElementById("productList");
  container.innerHTML = "";

  data.forEach(p => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${p.image || 'https://via.placeholder.com/150'}">
      <h3>${p.title}</h3>
      <p>₹${p.price}</p>
      <p>${p.category}</p>
      <button onclick="editProduct(${p.id})">Edit</button>
      <button onclick="deleteProduct(${p.id})">Delete</button>
    `;

    container.appendChild(div);
  });
}

// Delete
function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveData();
  displayProducts(products);
}

// Edit
function editProduct(id) {
  let product = products.find(p => p.id === id);

  let newTitle = prompt("Edit Title", product.title);
  let newPrice = prompt("Edit Price", product.price);

  if (newTitle && newPrice) {
    product.title = newTitle;
    product.price = Number(newPrice);
    saveData();
    displayProducts(products);
  }
}

// Search
document.getElementById("search").addEventListener("input", function() {
  let value = this.value.toLowerCase();
  let filtered = products.filter(p => p.title.toLowerCase().includes(value));
  displayProducts(filtered);
});

// Sort
document.getElementById("sort").addEventListener("change", function() {
  let sorted = [...products];

  if (this.value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (this.value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  displayProducts(sorted);
});

// Filter
document.getElementById("filter").addEventListener("input", function() {
  let value = this.value.toLowerCase();
  let filtered = products.filter(p => p.category.toLowerCase().includes(value));
  displayProducts(filtered);
});

// Load data on page load
displayProducts(products);