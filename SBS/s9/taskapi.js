const container = document.getElementById("products-container");
const loading = document.getElementById("loading");

async function getProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    loading.style.display = "none";

    data.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title.slice(0, 50)}...</h3>
        <p class="price">$${product.price}</p>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    loading.innerText = "Failed to load products.";
    console.log(error);
  }
}

getProducts();