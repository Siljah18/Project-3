
// Hae HTML elementit
const productList = document.getElementById("productList");
const categorySelect = document.getElementById("categorySelect");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const priceButton = document.getElementById("priceButton");
const sortSelect = document.getElementById("sortSelect");

// Tallennetaan haetut tuotteet API:sta
let allProducts = [];


// Haetaan tuotteet Fake Store API:sta
async function haeTuotteet() {
    try {
        // Haetaan Axios-kirjaston avulla tuotteet
        const response = await axios.get("https://fakestoreapi.com/products");

        // Tallennetaan haetut tuotteet
        const data = response.data;
        allProducts = data;

        // Hae tuoteryhmät
        const categories = [...new Set(data.map(product => product.category))];

        // Tuoteryhmät lisätään valintalistaan
        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });

        // Näytä tuotteet
        displayProducts(allProducts);
    // Virheen käsittely
    } catch (error) {
    productList.textContent = "Could not load products. Please try again.";
    console.log("Error:", error);
    console.log("Error message:", error.message);
    console.log("Error response:", error.response);
}
}

// Käynnistetään tuotteiden haku
haeTuotteet();



// Näytä tuotteet sivulla
function displayProducts(products) {
    // Tyhjennetään tuotelista jQueryllä
    $("#productList").empty();

    products.forEach(product => {
        // Luo kortti
        const productCard = $("<div>").addClass("product-card");

        // Luo kuva
        const image = $("<img>")
            .attr("src", product.image)
            .attr("alt", product.title);

        // Lisää nimi, hinta ja kategoria
        const title = $("<h3>").text(product.title);
        const price = $("<p>").text("$" + product.price);
        const category = $("<p>").text(product.category);

        // Lisää sisältö korttiin jQueryllä
        productCard.append(image, title, price, category);

        // Lisää kortti sivulle jQueryllä
        $("#productList").append(productCard);
    });
}


// Käsitellään painikkeiden klikkaukset ja kategoriavalikon tapahtumat jQueryllä
$("#searchButton").on("click", filterProducts);
$("#categorySelect").on("change", filterProducts);
$("#priceButton").on("click", filterProducts);
$("#sortSelect").on("change", filterProducts);

// Hae ja suodata tuotteet
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;

    const min = minPrice.value === "" ? 0 : Number(minPrice.value);
    const max = maxPrice.value === "" ? Infinity : Number(maxPrice.value);
    
    // Suodatetaan tuotteet
    const filteredProducts = allProducts.filter(product => {
        const matchesName = product.title.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "" || product.category === selectedCategory;
        const matchesPrice = product.price >= min && product.price <= max;

        return matchesName && matchesCategory && matchesPrice;
    });
   // Järjestetään tuotteet hinnan mukaan
const sortValue = sortSelect.value;

if (sortValue === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
} else if (sortValue === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
}

// Näytä suodatetut tuotteet
displayProducts(filteredProducts);

// Näytä ilmoitus, jos tuotteita ei löydy
if (filteredProducts.length === 0) {
    Swal.fire({
        title: "No products found!",
        text: "Try another search.",
        icon: "info",
        confirmButtonText: "OK"
    });
}
}