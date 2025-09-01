const form = document.getElementById("myform");

    form.addEventListener("submit", function(e){
      e.preventDefault();
      let isValid = true;

      // Username
      let username = document.getElementById("username").value.trim();
      if(username.length < 3){
        document.getElementById("userError").innerText = "At least 3 characters";
        isValid = false;
      } else {
        document.getElementById("userError").innerText = "";
      }

      // Email
      let email = document.getElementById("email").value.trim();
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if(!email.match(emailPattern)){
        document.getElementById("emailError").innerText = "Enter valid email";
        isValid = false;
      } else {
        document.getElementById("emailError").innerText = "";
      }

      // Password
      let password = document.getElementById("password").value.trim();
      if(password.length < 6){
        document.getElementById("passwordError").innerText = "At least 6 characters";
        isValid = false;
      } else {
        document.getElementById("passwordError").innerText = "";
      }

      // Age
      let age = document.getElementById("age").value;
      if(age === "" || age < 18){
        document.getElementById("ageError").innerText = "Must be 18 or older";
        isValid = false;
      } else {
        document.getElementById("ageError").innerText = "";
      }

      // Gender
      let gender = document.getElementById("gender").value;
      if(gender === ""){
        document.getElementById("genderError").innerText = "Please select gender";
        isValid = false;
      } else {
        document.getElementById("genderError").innerText = "";
      }

      // Agree
      let agree = document.getElementById("agree").checked;
      if(!agree){
        document.getElementById("agreeError").innerText = "You must agree";
        isValid = false;
      } else {
        document.getElementById("agreeError").innerText = "";
      }

      // Final
      if(isValid){
        alert("✅ Registration Successful!");
        form.reset();
      }
    });