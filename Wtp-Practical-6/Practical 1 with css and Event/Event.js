
// Mouse Events

const banner = document.getElementById("banner");
const homeLink = document.getElementById("homeLink");

// onclick event
homeLink.onclick = function () {
  alert("You clicked on the Home link!");
};

// onmouseover event
banner.onmouseover = function () {
  banner.style.backgroundColor = "darkorange";
};
banner.onmouseout = function () {
  banner.style.backgroundColor = "orange";
};

// Key Events
const nameField = document.getElementById("nameField");

// onkeydown
nameField.onkeydown = function () {
  nameField.style.backgroundColor = "#e0ffe0";
};

// onkeyup
nameField.onkeyup = function () {
  nameField.style.backgroundColor = "white";
};

// Form Events

const emailField = document.getElementById("emailField");
const form = document.getElementById("contactForm");

// onchange
emailField.onchange = function () {
  alert("Email field value changed!");
};

// onsubmit
form.onsubmit = function (e) {
  e.preventDefault();
  alert("Form submitted successfully!");
};

// Window and Document Events

// onload
window.onload = function () {
  console.log("Webpage loaded successfully!");
};

// onresize
window.onresize = function () {
  console.log("Window resized!");
};
