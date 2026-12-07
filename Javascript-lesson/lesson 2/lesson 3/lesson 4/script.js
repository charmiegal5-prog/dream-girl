
let products = [
    "Dresses",
    "Shoes",
    "Handbags",
    "Jewellery",
    "Watches"
];

const productList = document.getElementById("productList");

products.forEach(function(product) {

    const item = document.createElement("li");

    item.textContent = product;

    productList.appendChild(item);

});
