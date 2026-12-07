
const products = [
    {
        name: "Evening Dress",
        price: 2500,
        image: "Evening dress.jpg",
        category: "dresses"
    },
    {
        name: "Handbag",
        price: 3000,
        image: "handbag.jpg",
        category: "handbags"
    },
    
    {
        name: "Tote Bag",
        price: 3000,
        color: "Classic",
        image: "tote bag.png",
        category: "handbags"
    },
    {
        name: "Inspo Handbag",
        price: 3500,
        color: "Elegant",
        image: "inspo handbag.png",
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
        image: "gold heels.png",
        category: "shoes"
    },
    {
        name: "Cherry High Heels",
        price: 2500,
        color: "Cherry",
        image: "cherry heels.png",
        category: "shoes"
    },
    {
        name: "Silver High Heels",
        price: 2500,
        color: "Silver",
        image: "silver heels.png",
        category: "shoes"
    },
    {
        name: "Cream High Heels",
        price: 2500,
        color: "Cream",
        image: "cream heels.png",
        category: "shoes"
    },

    {
        name: "Summer Dress",
        price: 2500,
        image: "Summer Dress.jpg",
        category: "dresses"
    },

    {
        name: "Maroon Summer Dress",
        price: 2500,
        color: "Maroon",
        image: "maroon summer dress.png",
        category: "dresses"
    },
    {
        name: "White Striped Summer Dress",
        price: 2500,
        color: "White Striped",
        image: "white striped dress.png",
        category: "dresses"
    },
    {
        name: "Polka Dotted Summer Dress",
        price: 2500,
        color: "Polka Dotted",
        image: "polka dotted dress.png",
        category: "dresses"
    },
    {
        name: "Blue Striped Summer Dress",
        price: 2500,
        color: "Blue Striped",
        image: "blue striped dress.png",
        category: "dresses"
    },
    {
        name: "Blue Summer Dress",
        price: 2500,
        color: "Blue",
        image: "blue summer dress.png",
        category: "dresses"
    },
    {
        name: "Brown Summer Dress",
        price: 2500,
        color: "Brown",
        image: "brown summer dress.png",
        category: "dresses"
    },
    {
        name: "Cherry Summer Dress",
        price: 2500,
        color: "Cherry",
        image: "cherry summer dress.png",
        category: "dresses"
    },
    {
        name: "Cream Summer Dress",
        price: 2500,
        color: "Cream",
        image: "cream summer dress.png",
        category: "dresses"
    },
    {
        name: "Dotted  Dress",
        price: 2500,
        color: "Dotted",
        image: "dotted dress.png",
        category: "dresses"
    },
    {
        name: "Blue Evening Dress",
        price: 3500,
        color: "Blue",
        image: "blue dress.png",
        category: "dresses"
    },

    {
        name: "Black Evening Dress",
        price: 3500,
        color: "Black",
        image: "black dress.png",
        category: "dresses"
    },
    {
        name: "Red Evening Dress",
        price: 3500,
        color: "Red",
        image: "red dress.png",
        category: "dresses"
    },
    {
        name: "Brown Evening Dress",
        price: 3500,
        color: "Brown",
        image: "brown dress.png",
        category: "dresses"
    },
    {
        name: "Cream Evening Dress",
        price: 3500,
        color: "Cream",
        image: "cream dress.png",
        category: "dresses"
    },
    {
        name: "Maroon Evening Dress",
        price: 3500,
        color: "Maroon",
        image: "maroon dress.png",
        category: "dresses"
    },
    {
        name: "Navy Blue Evening Dress",
        price: 3500,
        color: "Navy Blue",
        image: "navy blue dress.png",
        category: "dresses"
    },
    {
        name: "Pink Evening Dress",
        price: 3500,
        color: "Pink",
        image: "pink dress.png",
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
