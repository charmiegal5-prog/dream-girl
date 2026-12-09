
const products = [
    {
        name: "Evening Dress",
        price: 2500,
        image: "Evening Dress.jpg",
        category: "dresses"
    },
    {
        name: "Handbag",
        price: 3000,
        image: "Handbag.jpg",
        category: "handbags"
    },
    
    {
        name: "Tote Bag",
        price: 3000,
        color: "Classic",
        image: "Tote Bags.png",
        category: "handbags"
    },
    {
        name: "Inspo Handbag",
        price: 3500,
        color: "Elegant",
        image: "Inspo Handbags.png",
        category: "handbags"
    },

    {
        name: "High Heels",
        price: 2000,
        image: "High Heels.jpg",
        category: "shoes"
    },

    {
        name: "Gold High Heels",
        price: 2500,
        color: "Gold",
        image: "Gold High Heels.png",
        category: "shoes"
    },
    {
        name: "Cherry High Heels",
        price: 2500,
        color: "Cherry",
        image: "Cherry High Heels.png",
        category: "shoes"
    },
    {
        name: "Silver High Heels",
        price: 2500,
        color: "Silver",
        image: "Silver High Heels.png",
        category: "shoes"
    },
    {
        name: "Cream High Heels",
        price: 2500,
        color: "Cream",
        image: "Cream High Heels.png",
        category: "shoes"
    },

    {
        name: "Summer Dress",
        price: 2500,
        image: "Summer Dress.jpg",
        category: "dresses"
    },
    {
        name: "Green Summer Dress",
        price: 2500,
        color: "Green",
        image: "Green Summer Dress.png",
        category:"dresses"

    },
    {
        name: "Maroon Summer Dress",
        price: 2500,
        color: "Maroon",
        image: "Maroon Summer Dress.png",
        category: "dresses"
    },
    {
        name: "White Stripped Summer Dress",
        price: 2500,
        color: "White Stripped",
        image: "White Stripped Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Polka Dotted Dress",
        price: 2500,
        color: "Polka Dotted",
        image: "Polka Dotted Dress.png",
        category: "dresses"
    },
    {
        name: "Blue Stripped Summer Dress",
        price: 2500,
        color: "Blue Stripped",
        image: "Blue Stripped Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Blue Summer Dress",
        price: 2500,
        color: "Blue",
        image: "Blue Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Brown Summer Dress",
        price: 2500,
        color: "Brown",
        image: "Brown Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Cherry Summer Dress",
        price: 2500,
        color: "Cherry",
        image: "Cherry Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Cream Summer Dress",
        price: 2500,
        color: "Cream",
        image: "Cream Summer Dress.png",
        category: "dresses"
    },
    {
        name: "Dotted  Dress",
        price: 2500,
        color: "Dotted",
        image: "Dotted Dress.png",
        category: "dresses"
    },
    {
        name: "Blue Evening Dress",
        price: 3500,
        color: "Blue",
        image: "Blue Evening Dress.png",
        category: "dresses"
    },

    {
        name: "Black Evening Dress",
        price: 3500,
        color: "Black",
        image: "Black Dress.png",
        category: "dresses"
    },
    {
        name: "Red Evening Dress",
        price: 3500,
        color: "Red",
        image: "Red Dress.png",
        category: "dresses"
    },
    {
        name: "Brown Evening Dress",
        price: 3500,
        color: "Brown",
        image: "Brown Dress.png",
        category: "dresses"
    },
    {
        name: "Cream Evening Dress",
        price: 3500,
        color: "Cream",
        image: "Cream Dress.png",
        category: "dresses"
    },
    {
        name: "Maroon Evening Dress",
        price: 3500,
        color: "Maroon",
        image: "Maroon Dress.png",
        category: "dresses"
    },
    {
        name: "Navy Blue Evening Dress",
        price: 3500,
        color: "Navy Blue",
        image: "Navy Blue Dress.png",
        category: "dresses"
    },
    {
        name: "Pink Evening Dress",
        price: 3500,
        color: "Pink",
        image: "Pink Dress.png",
        category: "dresses"
    }
];

const container = document.getElementById("products");

function displayProducts(productList) {
    if (!container) return;

    container.innerHTML = productList.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>KSh ${product.price}</p>
            ${product.color ? `<p>Colour: ${product.color}</p>` : ""}
            <button class="shop-btn"
                onclick="shopProduct('${product.name}')">
                Shop Now
            </button>
        </div>
    `).join("");
}

function filterProducts(category) {
    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    displayProducts(filteredProducts);

    document.querySelectorAll(".filter-buttons button").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = [...document.querySelectorAll(".filter-buttons button")]
        .find(button => button.getAttribute("onclick")?.includes("'" + category + "'"));

    if (activeButton) {
        activeButton.classList.add("active");
    }
}

function shopProduct(productName) {
    const phoneNumber = "254799517697";
    const message = "Hello DREAM GIRL! I would like to order " + productName;
    const whatsappURL = "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

filterProducts("all");

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you for joining the DREAM GIRL family!");
        newsletterForm.reset();
    });
}

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function() {
            loader.style.display = "none";
        }, 2000);
    }
});

// PRODUCT SEARCH

const productSearch = document.getElementById("productSearch");

if (productSearch) {
    productSearch.addEventListener("input", function() {
        const searchText = this.value.trim().toLowerCase();

        const matchingProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchText)
        );

        displayProducts(matchingProducts);
    });
}
