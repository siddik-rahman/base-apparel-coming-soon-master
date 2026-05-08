const form =document.querySelector("form");
const email = document.querySelector('input[type = "email"]');
const error = document.querySelector(".error");

form.addEventListener("submit", (e) => {
    e.preventDefault();

   const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   // Reset error message
   error.textContent = "";
   email.style.border = ""
 if(email.value.trim()==="") {
    error.textContent = "The input field is empty";
 } else if (!pattern.test(email.value)) {
    error.textContent = "The email address is not formatted correctly";
    email.style.borderColor = "1px solid red";
 }
        
});

