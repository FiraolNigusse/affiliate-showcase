fetch("products.json")
  .then(response => response.json())
  .then(products => {
    const container = document.getElementById("products");
    products.forEach((p, index) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.style.animationDelay = `${index * 0.2}s`; // stagger fade-in
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h2>${p.name}</h2>
        <p>${p.price}</p>
        <a href="${p.link}" target="_blank">View Product</a>
      `;
      container.appendChild(card);
    });
  })
  .catch(err => console.error("Error loading products:", err));
