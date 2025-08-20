// this code for form validation from BS
// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})();

// this code for form validation from geeksforgeeks
function validateForm() {
    const firstName = document.getElementById("firstName").value;
    const creditCardNumber = document.getElementById("creditCardNumber").value;

    const nameErr = document.getElementById("name-error");
    const numErr = document.getElementById("number-error");

    nameErr.textContent = "";
    numErr.textContent = "";

    let isValid = true;

    if (firstName === "" || firstName.length < 5) {
        nameErr.textContent = "Please enter a First Name with at least 5 characters.";
        isValid = false;
    }
    if (creditCardNumber === "" || creditCardNumber.length != 16 || isNaN(creditCardNumber)) {
        numErr.textContent = "Please enter a 16 Digit Credit Card Number.";
        isValid = false;
    }
    if (isValid) {
        alert("Form submitted successfully!");
        return true;
    }
    else {
        return false;
    }
}

function resetErrors() {
    document.getElementById("name-error").textContent = "";
    document.getElementById("number-error").textContent = "";
}

// this code for live date and time
// create a function to update the date and time
function updateDateTime() {
    // create a new `Date` object
    const now = new Date();

    // get the current date and time as a string
    const currentDateTime = now.toLocaleString();

    // update the `textContent` property of the `span` element with the `id` of `datetime`
    document.querySelector('#datetime').textContent = currentDateTime;
}

// call the `updateDateTime` function every second
setInterval(updateDateTime, 1000);