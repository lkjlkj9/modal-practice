export function createModal({
     title = "", 
     content = "", 
     buttons = [] 
    }) {

  const modal = document.createElement("div");
  modal.className = "modal-wrapper";

  modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class = 'modal-close'>
                ✖
                </button>
            </div>

        <div class="modal-body">
            ${content}
        </div>
        <div class="modal-footer">
            ${buttons
              .map(
                (button) => `
                <button class = "${button.className || ""}"
                button-data-id = '${button.id}'>${button.text}</button>
                `,
              )
              .join("")}
        </div>
    </div>;

`;



const closeBtn = modal.querySelector(".modal-close");
function open() {
  document.body.append(modal);
  setTimeout(() => {
    modal.classList.add("open");
  }, 0);
}

function closeMod() {
  modal.classList.remove("open");
}

function destroy() {
  modal.remove();
}

closeBtn.addEventListener("click", () => {
  closeMod();

  setTimeout(() => {
    destroy();
  }, 300);
});


return {
    open,
    closeMod,
    destroy,
    element: modal
};

}
