const products = [
    {
        name: "Evening Dress",
        price: 3500,
        color: "Gold",
        size: "Medium"
    },
    {
        name: "Handbag",
        price: 2200,
        color: "Black",
        size: "Small"
    },
    {
        name: "High Heels",
        price: 2800,
        color: "Nude",
        size: "39"
    },
    {
        name: "Summer Dress",
        price: 2500,
        color: "Black",
        size: "Medium"
    }
];

const productContainer = document.getElementById("product");

products.forEach(function(product) {
    productContainer.innerHTML += `
        <div class="product-card">
            <h2>${product.name}</h2>
            <p class="price">KSh ${product.price}</p>
            <p>Color: ${product.color}</p>
            <p>Size: ${product.size}</p>
        </div>
    `;
});