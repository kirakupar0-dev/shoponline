const tiles = document.querySelector(".tiles");
async function loadProducts() {
    tiles.innerHTML = "";

    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();

    const fragment = document.createDocumentFragment();

    data.products.forEach(product => {
        const item = document.createElement("div");
        item.className = "item";

        item.innerHTML = `
            <img src="${product.thumbnail}" class="item_img" alt="">
            <div class="item_info">
            <p><strong>${product.title}</strong></p>
            <p>$${product.price}</p>
            </div>
            <a href="">
            <div class="button">Add to cart</div>
            </a>
        `;

        fragment.appendChild(item);
    });

    tiles.appendChild(fragment);
}

loadProducts();