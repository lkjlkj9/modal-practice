export function renderCards(contaiter, products) {
  contaiter.innerHTML = products
    .map(
      (product) => `
        <div class="card">
  <img src="${product.img}" alt="${product.title}" />
  <h2>${product.title}</h2>
  <div class="card-action">
    <button 
    data-action="price" 
    data-id="${product.id}">Узнать цену</button>
    <button 
    data-action="delete" 
    data-id="${product.id}">Удалить</button>
  </div>
</div>
`).join("");
}
