// Select wrapper and form headers
const wrapper = document.querySelector(".wrapper"),
signupHeader = document.querySelector(".signup header"),
loginHeader = document.querySelector(".login header");

// Switch to login form when login header is clicked
loginHeader.addEventListener("click", () => {
wrapper.classList.add("active");
});

// Switch to signup form when signup header is clicked
signupHeader.addEventListener("click", () => {
wrapper.classList.remove("active");
});