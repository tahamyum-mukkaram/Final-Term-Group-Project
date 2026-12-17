// Get the form
var form = document.getElementById("inquiryForm");

form.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  // Get the values typed by the user
  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var mobile = document.getElementById("mobile").value.trim();
  var program = document.getElementById("program").value;
  var description = document.getElementById("description").value.trim();

  // Clear old messages
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("mobileError").innerHTML = "";
  document.getElementById("programError").innerHTML = "";
  document.getElementById("descError").innerHTML = "";
  document.getElementById("successMessage").innerHTML = "";

  var isValid = true;

  // 1. Full name is required
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Please enter your full name.";
    isValid = false;
  }

  // 2. Email is required and must look like a real email
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("emailError").innerHTML = "Please enter your email address.";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email (example: name@gmail.com).";
    isValid = false;
  }

  // 3. Mobile number is required and must contain 11 digits (example: 03001234567)
  var mobilePattern = /^[0-9]{11}$/;
  if (mobile === "") {
    document.getElementById("mobileError").innerHTML = "Please enter your mobile number.";
    isValid = false;
  } else if (!mobilePattern.test(mobile)) {
    document.getElementById("mobileError").innerHTML = "Mobile number must be 11 digits (example: 03001234567).";
    isValid = false;
  }

  // 4. A program must be selected
  if (program === "") {
    document.getElementById("programError").innerHTML = "Please select an academic program.";
    isValid = false;
  }

  // 5. Inquiry description is required
  if (description === "") {
    document.getElementById("descError").innerHTML = "Please write your inquiry.";
    isValid = false;
  }

  // If everything is correct, show the success message
  if (isValid === true) {
    document.getElementById("successMessage").innerHTML =
      "Thank you, " + name + "! Your inquiry for " + program + " has been submitted successfully.";
    form.reset();
  }
});