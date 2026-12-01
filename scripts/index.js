import { openModal, closeModal, handleOverlayClick } from "./utils.js";
import { FormValidator } from "./FormValidator.js";
import { Card } from "./Card.js";

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional da Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const profileEditButton = document.querySelector(".profile__edit-button");
const profileAddButton = document.querySelector(".profile__add-button");
const editProfileModal = document.querySelector("#edit-popup");
const newCardModal = document.querySelector("#new-card-popup");
const modals = document.querySelectorAll(".popup");
const closeButtons = document.querySelectorAll(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const editProfileForm = editProfileModal.querySelector(".popup__form");
const nameInput = editProfileForm.querySelector(".popup__input_type_name");
const descriptionInput = editProfileForm.querySelector(
  ".popup__input_type_description",
);
const newCardForm = newCardModal.querySelector(".popup__form");
const cardNameInput = newCardForm.querySelector(".popup__input_type_card-name");
const cardLinkInput = newCardForm.querySelector(".popup__input_type_url");
const cardsContainer = document.querySelector(".cards__list");

const editProfileFormValidator = new FormValidator(
  validationConfig,
  editProfileForm,
);
const newCardFormValidator = new FormValidator(validationConfig, newCardForm);

function fillProfileForm() {
  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  editProfileFormValidator.resetValidation();
  openModal(editProfileModal);
}

function handleOpenNewCardModal() {
  newCardFormValidator.resetValidation();
  openModal(newCardModal);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;
  closeModal(editProfileModal);
}

function renderCard(cardData, method = "prepend") {
  const card = new Card(cardData, "#card-template");
  cardsContainer[method](card.generateCard());
}

function handleNewCardFormSubmit(evt) {
  evt.preventDefault();
  renderCard({ name: cardNameInput.value, link: cardLinkInput.value });
  newCardForm.reset();
  closeModal(newCardModal);
}

profileEditButton.addEventListener("click", handleOpenEditModal);
profileAddButton.addEventListener("click", handleOpenNewCardModal);

modals.forEach(function (modal) {
  modal.addEventListener("mousedown", handleOverlayClick);
});

closeButtons.forEach(function (closeButton) {
  const modal = closeButton.closest(".popup");
  closeButton.addEventListener("click", function () {
    closeModal(modal);
  });
});

editProfileForm.addEventListener("submit", handleProfileFormSubmit);
newCardForm.addEventListener("submit", handleNewCardFormSubmit);

editProfileFormValidator.setEventListeners();
newCardFormValidator.setEventListeners();

initialCards.forEach(function (cardData) {
  renderCard(cardData, "append");
});
