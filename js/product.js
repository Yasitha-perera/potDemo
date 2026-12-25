(async () => {
  const code = new URLSearchParams(location.search).get('code')?.toUpperCase();
  const products = await fetch('products.json').then(response => response.json());
  const product = products.find(item => item.Code === code) || products[0];
  document.title = `${product.Code} | Urban Decor`;
  document.querySelector('#product-code').textContent = product.Code;
  document.querySelector('#product-title').textContent = product.Code;
  document.querySelector('#product-category').textContent = product.Label;
  const image = document.querySelector('#product-image');
  image.src = product.Asset;
  image.alt = `${product.Code} planter`;
  document.querySelector('#quote-link').href = `contact.html?code=${product.Code}`;
  /* more pieces from the same space */
  const same = products.filter(item => item.Category === product.Category);
  const start = same.indexOf(product);
  const more = [1, 2, 3, 4].map(step => same[(start + step) % same.length]);
  document.querySelector('#related').append(...more.map(item => {
    const card = document.createElement('a');
    card.className = 'pc';
    card.href = `product.html?code=${item.Code}`;
    card.innerHTML = '<div class="im"><img loading="lazy"><span class="qv">View details</span></div><div class="meta"><b></b><small>Size on request</small></div><small></small>';
    const picture = card.querySelector('img');
    picture.src = item.Asset;
    picture.alt = `${item.Code} planter`;
    card.querySelector('b').textContent = item.Code;
    card.lastElementChild.textContent = item.Label;
    return card;
  }));
})();
