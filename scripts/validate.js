function showInputError(formElement, inputElement, errorMessage, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.add(config.inputErrorClass);
  errorElement.textContent = errorMessage;
  errorElement.classList.add(config.errorClass);
}

function hideInputError(formElement, inputElement, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.remove(config.inputErrorClass);
  errorElement.classList.remove(config.errorClass);
  errorElement.textContent = "";
}

function checkInputValidity(formElement, inputElement, config) {
  if (inputElement.validity.valid) {
    hideInputError(formElement, inputElement, config);
  } else {
    showInputError(
      formElement,
      inputElement,
      inputElement.validationMessage,
      config,
    );
  }
}

function hasInvalidInput(inputList) {
  return inputList.some(function (inputElement) {
    return !inputElement.validity.valid;
  });
}

function toggleButtonState(inputList, buttonElement, config) {
  const isFormInvalid = hasInvalidInput(inputList);
  buttonElement.classList.toggle(config.inactiveButtonClass, isFormInvalid);
  buttonElement.disabled = isFormInvalid;
}

function getFormParts(formElement, config) {
  return {
    inputList: Array.from(formElement.querySelectorAll(config.inputSelector)),
    buttonElement: formElement.querySelector(config.submitButtonSelector),
  };
}

function setEventListeners(formElement, config) {
  const { inputList, buttonElement } = getFormParts(formElement, config);
  toggleButtonState(inputList, buttonElement, config);
  inputList.forEach(function (inputElement) {
    inputElement.addEventListener("input", function () {
      checkInputValidity(formElement, inputElement, config);
      toggleButtonState(inputList, buttonElement, config);
    });
  });
}

function enableValidation(config) {
  const formList = document.querySelectorAll(config.formSelector);
  formList.forEach(function (formElement) {
    setEventListeners(formElement, config);
  });
}

function resetValidation(formElement, config) {
  const { inputList, buttonElement } = getFormParts(formElement, config);
  inputList.forEach(function (inputElement) {
    hideInputError(formElement, inputElement, config);
  });
  toggleButtonState(inputList, buttonElement, config);
}
