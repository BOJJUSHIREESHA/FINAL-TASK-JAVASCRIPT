const productContainer =document.getElementById("products");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const sortFilter = document.getElementById("sortFilter");

let allProducts = [];


// Loading State
productContainer.innerHTML =
  "<h2>Loading...</h2>";


// Fetch API
fetch("https://fakestoreapi.com/products/")
  .then((response) => {

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    return response.json();

  })

  .then((data) => {

    allProducts = data;

    displayProducts(allProducts);

    loadCategories(allProducts);

  })

  .catch((error) => {

    console.log(error);

    productContainer.innerHTML =
      "<h2>Failed to load data</h2>";

  });



// Display Products
function displayProducts(data) {

  productContainer.innerHTML = "";

  data.forEach((product) => {

    const card =
      document.createElement("div");

    card.classList.add("card");

    // Title max 50 chars
    const title =
      product.title.length > 50
        ? product.title.slice(0, 50) + "..."
        : product.title;

    // Description max 60 chars
    const description =
      product.description.length > 60
        ? product.description.slice(0, 60) + "..."
        : product.description;

    card.innerHTML = `
      <img src="${product.image}" 
           alt="${product.title}">

      <h3>${title}</h3>

      <p class="price">
        $${product.price}
      </p>

      <p>${description}</p>

      <button class="view-btn">
        View More
      </button>

      <button class="cart-btn">
        Add to Cart
      </button>
    `;

    // View More
    const viewBtn =
      card.querySelector(".view-btn");

    viewBtn.addEventListener("click", () => {

      alert(
`Title: ${product.title}

Price: $${product.price}

Category: ${product.category}

Description:
${product.description}`
      );

    });


    // Add To Cart
    const cartBtn =
      card.querySelector(".cart-btn");

    cartBtn.addEventListener("click", () => {

      let cart =
        JSON.parse(
          localStorage.getItem("cart")
        ) || [];

      cart.push(product);

      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );

      alert("Product added to cart!");

    });

    productContainer.appendChild(card);

  });

}



// Load Categories
function loadCategories(products) {

  const categories = [
    ...new Set(
      products.map(
        (product) => product.category
      )
    )
  ];

  categories.forEach((category) => {

    const option =
      document.createElement("option");

    option.value = category;

    option.textContent = category;

    categoryFilter.appendChild(option);

  });

}



// Filter + Sort
function filterProducts() {

  let filteredProducts = [...allProducts];

  // Search
  const searchValue =
    searchInput.value.toLowerCase();

  filteredProducts =
    filteredProducts.filter((product) => {

      return product.title
        .toLowerCase()
        .includes(searchValue);

    });


  // Category
  const selectedCategory =
    categoryFilter.value;

  if (selectedCategory !== "all") {

    filteredProducts =
      filteredProducts.filter((product) => {

        return (
          product.category ===
          selectedCategory
        );

      });

  }


  // Sort
  const sortValue =
    sortFilter.value;

  if (sortValue === "lowToHigh") {

    filteredProducts.sort(
      (a, b) => a.price - b.price
    );

  }

  else if (sortValue === "highToLow") {

    filteredProducts.sort(
      (a, b) => b.price - a.price
    );

  }


  displayProducts(filteredProducts);

}



// Event Listeners
searchInput.addEventListener(
  "input",
  filterProducts
);

categoryFilter.addEventListener(
  "change",
  filterProducts
);

sortFilter.addEventListener(
  "change",
  filterProducts
);