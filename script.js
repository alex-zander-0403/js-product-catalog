import { products1 } from "./data1.js";
import { products2 } from "./data2.js";

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const productsContainer = document.getElementById("products-container");
const loader = document.getElementById("loader");

const data1 = JSON.parse(products1);
const data2 = JSON.parse(products2);

// const allProducts = data1.concat(data2)
const allProducts = [...data1, ...data2];

const sortedProducts = allProducts.sort((a, b) => {
  if (a.type === "аксессуары" && b.type === "велосипеды") return 1;
  if (a.type === "велосипеды" && b.type === "аксессуары") return -1;
  return 0;
});

// определение скидки
const discountedProducts = sortedProducts.map((prod) => {
  const currentDate = new Date();
  const arrivalDate = new Date(prod.arrival_date);
  const timeDifference = currentDate - arrivalDate;
  const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  let discountedPrice = prod.price;

  if (daysDifference > 180) {
    discountedPrice *= 0.8;
  } else if (daysDifference > 90) {
    discountedPrice *= 0.9;
  }

  return { ...prod, newPrice: discountedPrice };
});

const productsWithId = discountedProducts.map((el, i) => {
  return { ...el, id: i + 1 };
});

function renderProducts(productsWithId) {
  //
  if (productsWithId.length === 0) {
    productsContainer.innerHTML = "<p class='message'>Товар не найден</p>";
    return;
  }

  const productsInHtml = productsWithId
    .map((prod) => {
      return `<div class="product">
        <h2>${prod.name}</h2>
        <p><strong>Производитель:</strong> ${prod.brand}</p>
        <img src="../img/${prod.img}" alt="img" />
        <p class="product-price">
          <strong>Цена:</strong>
          <span class="new-price">${prod.newPrice} руб.</span>
        </p>

        ${
          prod.price !== prod.newPrice
            ? `
            <p class="product-old-price">
              <strong>Старая цена:</strong>
              <span class="old-price">${prod.price} руб.</span>
            </p>
          `
            : ""
        }

        <p><strong>Цвет:</strong> ${prod.color}</p>
        <p class="product-description">
          <strong>Описание:</strong> ${prod.description}
        </p>

        ${
          prod.size
            ? `<p class="product-size"><strong>Размер:</strong> ${prod.size}</p>`
            : ""
        }
        
        ${
          prod.weight
            ? `<p class="product-weight"><strong>Вес:</strong> ${prod.weight} кг</p>`
            : ""
        }
        
      </div>`;
    })
    .join("");

  productsContainer.innerHTML = productsInHtml;
}

// -----

function search() {
  const searchQuery = searchInput.value.toLowerCase().trim();
  const foundedProducts = discountedProducts.filter((el) =>
    el.name.toLowerCase().includes(searchQuery)
  );

  showLoader();
  setTimeout(() => {
    renderProducts(foundedProducts);
    hideLoader();
  }, 1000);

  renderProducts(foundedProducts);
}

searchBtn.addEventListener("click", search);

searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    search();
  }
});

// -----

function showLoader() {
  loader.style.display = "block";
  productsContainer.style.display = "none";
}
function hideLoader() {
  loader.style.display = "none";
  productsContainer.style.display = "flex";
}

// -----

showLoader();

setTimeout(() => {
  renderProducts(productsWithId);
  hideLoader();
}, 2000);
