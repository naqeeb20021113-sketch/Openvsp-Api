const medicalItems = [
  {
    name: "Digital Thermometer",
    category: "Diagnostics",
    price: 14.99,
    description: "Fast, accurate readings with a fever alert.",
  },
  {
    name: "First Aid Kit",
    category: "First Aid",
    price: 29.5,
    description: "Comprehensive emergency supplies for home and travel.",
  },
  {
    name: "Nitrile Gloves (100 pcs)",
    category: "PPE",
    price: 19.0,
    description: "Powder-free disposable gloves for safe handling.",
  },
  {
    name: "Blood Pressure Monitor",
    category: "Diagnostics",
    price: 45.0,
    description: "Automatic upper-arm monitor with memory storage.",
  },
  {
    name: "Foldable Walking Cane",
    category: "Mobility",
    price: 24.75,
    description: "Lightweight, adjustable cane with anti-slip tip.",
  },
  {
    name: "Face Mask Pack (50)",
    category: "PPE",
    price: 12.25,
    description: "Comfortable 3-layer masks for daily protection.",
  },
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function createCard(item) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <h4>${item.name}</h4>
    <p>${item.description}</p>
    <p><strong>Category:</strong> ${item.category}</p>
    <p class="price">$${item.price.toFixed(2)}</p>
  `;
  return card;
}

function renderProducts(items) {
  productGrid.innerHTML = "";

  if (items.length === 0) {
    productGrid.innerHTML = "<p>No matching products found.</p>";
    return;
  }

  items.forEach((item) => productGrid.appendChild(createCard(item)));
}

searchInput.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase().trim();
  const filtered = medicalItems.filter(
    (item) =>
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

renderProducts(medicalItems);
