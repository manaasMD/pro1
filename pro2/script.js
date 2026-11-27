
// Function to send message

function send() {

    var message = document.getElementById("msg").value;

    if (message == "") {
        alert("Please type a message");
    }
    else {

        var chat = document.getElementById("chat");

        var newMessage = document.createElement("p");

        newMessage.innerHTML = message;

        newMessage.className = "send";

        chat.appendChild(newMessage);

        document.getElementById("msg").value = "";
    }
}


// Function to change chat person

function openChat(person) {

    document.getElementById("name").innerHTML = person;

    document.getElementById("chat").innerHTML =
        "<p class='receive'>Hello " + person + "!</p>";
}
