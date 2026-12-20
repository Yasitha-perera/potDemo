(async () => {
  const code = new URLSearchParams(location.search).get('code')?.toUpperCase();
  const products = await fetch('products.json').then(response => response.json());
  const product = products.find(item => item.Code === code) || products[0];
  document.title = `${product.Code} | POTS`;
  document.querySelector('#product-code').textContent = product.Code;
  document.querySelector('#product-title').textContent = product.Code;
  document.querySelector('#product-category').textContent = product.Label;
  const image = document.querySelector('#product-image');
  image.src = product.Asset;
  image.alt = `${product.Code} planter`;
  document.querySelector('#quote-link').href = `contact.html?code=${product.Code}`;
})();
