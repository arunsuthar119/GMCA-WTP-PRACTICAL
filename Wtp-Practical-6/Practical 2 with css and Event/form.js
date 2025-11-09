 // --- Mouse Events ---
        const previousJobInput = document.getElementById("previousjob");

        previousJobInput.ondblclick = function () {
            alert("You double-clicked on Previous Job Title!");
        };

        previousJobInput.onmouseup = function () {
            console.log("Mouse button released on Previous Job Title input.");
        };

     

        // Key Events
const fnameInput = document.getElementById("fname");

fnameInput.onkeydown = function () {
 fnameInput.style.backgroundColor = "#e0ffe0";
};

fnameInput.onkeyup = function () {
  fnameInput.style.backgroundColor ="white";
};

        // --- Form Events ---
        const form = document.getElementById("applicationForm");
        const emailField = document.getElementById("email");

        emailField.onchange = function () {
            alert("Email field value changed!");
        };

        form.onsubmit = function (e) {
            e.preventDefault();
            alert("Form submitted successfully!");
        };

        // --- Window Events ---
    window.onscroll = function () {
        console.log(`Scrolled to position: ${window.scrollY}px`);
    };
   window.onload = function () {
    console.log("Page loaded successfully!");
};
