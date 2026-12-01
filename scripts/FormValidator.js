export class FormValidator {
  constructor(config, formElement) {
    this._config = config;
    this._form = formElement;
    this._inputList = Array.from(
      this._form.querySelectorAll(this._config.inputSelector),
    );
    this._buttonElement = this._form.querySelector(
      this._config.submitButtonSelector,
    );
  }

  _getErrorElement(inputElement) {
    return this._form.querySelector(`#${inputElement.id}-error`);
  }

  _showInputError(inputElement) {
    const errorElement = this._getErrorElement(inputElement);
    inputElement.classList.add(this._config.inputErrorClass);
    errorElement.textContent = inputElement.validationMessage;
    errorElement.classList.add(this._config.errorClass);
  }

  _hideInputError(inputElement) {
    const errorElement = this._getErrorElement(inputElement);
    inputElement.classList.remove(this._config.inputErrorClass);
    errorElement.classList.remove(this._config.errorClass);
    errorElement.textContent = "";
  }

  _checkInputValidity(inputElement) {
    if (inputElement.validity.valid) {
      this._hideInputError(inputElement);
    } else {
      this._showInputError(inputElement);
    }
  }

  _hasInvalidInput() {
    return this._inputList.some((inputElement) => !inputElement.validity.valid);
  }

  _toggleButtonState() {
    const isFormInvalid = this._hasInvalidInput();
    this._buttonElement.classList.toggle(
      this._config.inactiveButtonClass,
      isFormInvalid,
    );
    this._buttonElement.disabled = isFormInvalid;
  }

  setEventListeners() {
    this._toggleButtonState();
    this._inputList.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        this._checkInputValidity(inputElement);
        this._toggleButtonState();
      });
    });
  }

  resetValidation() {
    this._inputList.forEach((inputElement) => {
      this._hideInputError(inputElement);
    });
    this._toggleButtonState();
  }
}
