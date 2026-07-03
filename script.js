
function welcomeUser() {
    alert("Welcome to Smart Personal Data Ecosystem");

    var consent = confirm("Do you want to start document verification?");
    if (consent == false) {
        alert("Verification cancelled");
    }

    var name = prompt("Enter your name:");
    if (name != null) {
        alert("Hello " + name + ", proceed with document upload.");
    }
}


function verifyStatus() {
    var score = prompt("Enter verification score:");
    if (score >= 80) {
        alert("Document Verified Successfully");
    } else {
        alert("Document Verification Failed");
    }
}


function showScanDate() {
    var scanDate = new Date();
    alert("Document Scanned On: " + scanDate.toDateString());
}


function validateUserDetails() {
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    var phonePattern = /^[0-9]{10}$/;
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!phonePattern.test(phone)) {
        alert("Invalid Phone Number");
        return false;
    }

    if (!emailPattern.test(email)) {
        alert("Invalid Email Address");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    alert("User details validated successfully");
    return true;
}


function loginCheck() {
    var uname = document.getElementById("uname").value;
    var pwd = document.getElementById("pwd").value;

    if (uname == "admin" && pwd == "verify123") {
        alert("Authorized User");
    } else if (uname != "admin") {
        alert("Invalid User Name");
    } else {
        alert("Invalid Password");
    }
}
