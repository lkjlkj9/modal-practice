import { products } from "./data.js";
import { renderCards } from "./cards.js";
import { createModal } from "./modal.js";

let cardsContainer = document.querySelector("#cards");

renderCards(cardsContainer, products);

document.addEventListener("click", async (event) => {
    console.log(event.target);
    
  const button = event.target.closest("button");
  if (!button) return;

  let action = button.dataset.action;
  let id = +button.dataset.id;
  if (!action || !id) return;

  const product = products.find((item) => item.id === id);
  if (!product) return;

  if (action === "price") {
    const result = await new Promise((resolve) => {
      const modal = createModal({
        title: product.title,

        content: `<p>Цена товара: <b>${product.price}</b></p>`,

        buttons: [
          {
            id: "cancel",
            text: "Отмена",
          },
          {
            id: "cart",
            text: "Добавить в корзину",
            className: "primary",
          },
        ],
      });

      modal.open();

      modal.element.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-button-id]");

        if (!btn) return;

        console.log(btn);
        const btnId = btn.dataset.buttonId;

        modal.close();

        setTimeout(() => {
          modal.destroy();
          resolve(btnId);
        }, 300);
      });
    });

    console.log(result);
  }

  if (action === "delete") {
    const result = await new Promise((resolve) => {
      const modal = createModal({
        title: "Удаление",
        content: `<p>вы уверены, что хотите удалить?</p>`,
        buttons: [
          {
            id: "cancel",
            text: "Отмена",
          },
          {
            id: "delete",
            text: "Удалить",
            className: "danger",
          },
        ],
      });

      modal.open();

      modal.element.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-button-id]");
        if (!btn) return;

        const btnId = btn.dataset.buttonId;

        modal.closeMod();

        setTimeout(() => {
          modal.destroy();
          resolve(btnId);
        }, 300);
      });
    });
    if (result === "delete") {
      const index = products.findIndex((item) => item.id === id);
      products.splice(index, 1);
      renderCards(cardsContainer, products);
    }
  }
});

