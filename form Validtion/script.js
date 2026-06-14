class FormValidator {
  constructor(form, firstName, lastName, email, password) {
    this.form = form;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.password = password;
  }

  // 1️  VALIDATE FORM
  validateForm() {
    this.checkString(this.firstName, "First Name");
    this.checkString(this.lastName, "Last Name");
    this.checkString(this.password, "Password");
    this.checkEmail(this.email);

    return this.isFormValid();
  }

  // 2️ RETRIEVE USER DATA
  getUserData() {
    const user = {
      firstName: this.firstName.value.trim(),
      lastName: this.lastName.value.trim(),
      email: this.email.value.trim(),
      password: this.password.value.trim()
    };

    console.log("User Object:", user);
    return user;
  }

  // 3️ CHECK STRING
  checkString(input, fieldName) {
    if (input.value.trim() === "") {
      this.showError(input, `${fieldName} cannot be empty`);
    } else {
      this.showSuccess(input);
    }
  }

  // 4️ CHECK NUMBER
  checkNumber(input, fieldName) {
    if (isNaN(input.value) || input.value.trim() === "") {
      this.showError(input, `${fieldName} must be a number`);
    } else {
      this.showSuccess(input);
    }
  }

  // EMAIL VALIDATION
  checkEmail(input) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (input.value.trim() === "") {
      this.showError(input, "Email cannot be empty");
    } else if (!pattern.test(input.value.trim())) {
      this.showError(input, "Invalid email");
    } else {
      this.showSuccess(input);
    }
  }

  // UI ERROR
  showError(input, message) {
    const group = input.parentElement;
    const error = group.querySelector(".error");

    group.classList.add("input-error");
    error.textContent = message;
  }

  // UI SUCCESS
  showSuccess(input) {
    const group = input.parentElement;
    const error = group.querySelector(".error");

    group.classList.remove("input-error");
    error.textContent = "";
  }

  // FINAL CHECK
  isFormValid() {
    const groups = document.querySelectorAll(".input-group");

    for (let group of groups) {
      if (group.classList.contains("input-error")) {
        return false;
      }
    }
    return true;
  }
}

//  USAGE

const form = document.getElementById("signupForm");

const validator = new FormValidator(
  form,
  document.getElementById("firstName"),
  document.getElementById("lastName"),
  document.getElementById("email"),
  document.getElementById("password")
);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (validator.validateForm()) {
    validator.getUserData();
    alert("Form is valid. Check console.");
    form.reset();
  }
});
