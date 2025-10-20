'use strict';

const API_URL = 'https://www.course-api.com/javascript-store-products';
const productContainer = document.getElementById('product-container');

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function handleError(error) {
  console.error('An error occurred:', error.message || error);
  productContainer.innerHTML =
    '<p class="error">Error loading products. Please try again later.</p>';
}

function displayProducts(products) {
  const firstFive = products.slice(0, 5);
  productContainer.innerHTML = firstFive
    .map((item) => {
      const { name, price, image } = item.fields;
      const img = image && image[0] ? image[0].url : '';
      return `
        <article class="product-card">
          <img src="${img}" alt="${name}" />
          <h3>${name}</h3>
          <p class="price">${formatPrice(price)}</p>
        </article>
      `;
    })
    .join('');
}

function fetchProductsThen() {
  return fetch(API_URL)
    .then((response) => {
      console.log('When debugging check res.ok:', response.ok);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then((products) => {
      products.slice(0, 5).forEach((p) => console.log(p.fields.name));
      displayProducts(products);
    })
    .catch(handleError);
}

async function fetchProductsAsync() {
  try {
    const response = await fetch(API_URL);
    console.log('When debugging check res.ok:', response.ok);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

fetchProductsThen();
fetchProductsAsync();
