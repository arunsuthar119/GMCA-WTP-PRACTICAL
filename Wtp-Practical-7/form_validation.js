function isValidInputChar(e) {
    const char = String.fromCharCode(e.which);
    if (!/[A-Za-z]/.test(char)) {
        e.preventDefault();
    }
}
window.onload = function () {
    //date validation
    let curretnDate = new Date().toISOString().split("T")[0];
    document.getElementById("dob").max = curretnDate;
    document.getElementById("start-date").min = curretnDate;

    const form = document.getElementById("applicationForm");

    //live validation
    let fname = document.getElementById("fname");
    let lname = document.getElementById("lname");
    let mobile = document.getElementById("mobile");
    let qualification = document.getElementById("qualification");
    let jobPosition = document.getElementById("job-position");

    fname.addEventListener("keypress",isValidInputChar);
    lname.addEventListener("keypress",isValidInputChar);
    qualification.addEventListener("keypress",isValidInputChar);
    jobPosition.addEventListener("keypress",isValidInputChar);

    form.onsubmit = function (e) {
        var fname = document.getElementById("fname").value.trim();
        var lname = document.getElementById("lname").value.trim();
        var email = document.getElementById("email").value.trim();
        var mobile = document.getElementById("mobile").value.trim();
        var dob = document.getElementById("dob").value;
        var qualification = document.getElementById("qualification").value;
        var jobPosition = document.getElementById("job-position").value;
        var startDate = document.getElementById("start-date").value;

        if (fname === "" || lname === "") {
            alert("Please enter your first and last name.");
            return false;
        }

        if (dob === "") {
            alert("Please select your date of birth.");
            return false;
        }

        if (mobile === "") {
            alert("Please enter mobile number.");
            return false;
        } else if (isNaN(mobile) || mobile.length != 10) {
            alert("Mobile number should be 10 digits.");
            return false;
        }

        if (email === "") {
            alert("Email field cannot be empty.");
            return false;
        } else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
            alert("Please enter a valid email id.");
            return false;
        }

        if (qualification === "Education" || qualification === "" || qualification == null) {
            alert("Please select your qualification.");
            return false;
        }

        if (jobPosition === "Position" || jobPosition === "" || jobPosition == null) {
            alert("Please select a job position.");
            return false;
        }

        if (startDate === "") {
            alert("Please enter your available start date.");
            return false;
        }

        alert("Form submitted successfully!");
        return true;
    }
}
