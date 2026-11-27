
function login() {

    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user == "admin" && pass == "12345") {
        document.getElementById("loginMsg").innerHTML =
        "Valid Login!";
    }
    else {
        document.getElementById("loginMsg").innerHTML =
        "Invalid Username or Password!";
    }
}


document.getElementById("studentForm").onsubmit = function(e) {

    e.preventDefault();

    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var phone = document.getElementById("phone").value;

    if (age >= 30) {
        alert("Age should be below 30");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain 10 digits");
        return;
    }

    document.getElementById("result").innerHTML =
    "Registration Successful!";

};
