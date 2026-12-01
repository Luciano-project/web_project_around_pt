const imageModal = document.querySelector("#image-popup");
const imageModalPicture = imageModal.querySelector(".popup__image");
const imageModalCaption = imageModal.querySelector(".popup__caption");

function handleEscapeKey(evt) {
  if (evt.key === "Escape") {
    closeModal(document.querySelector(".popup_is-opened"));
  }
}

export function handleOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closeModal(evt.currentTarget);
  }
}

export function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscapeKey);
}

export function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscapeKey);
}

function fillImageModal(cardData) {
  imageModalPicture.src = cardData.link;
  imageModalPicture.alt = cardData.name;
  imageModalCaption.textContent = cardData.name;
}

export function handleCardImageClick(cardData) {
  fillImageModal(cardData);
  openModal(imageModal);
}
