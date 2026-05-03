function sendMessage() {
    let input = document.getElementById("user-input").value;
    let chatBox = document.getElementById("chat-box");

    let userMsg = "<p><b>You:</b> " + input + "</p>";
    chatBox.innerHTML += userMsg;

    let botReply = getBotResponse(input);
    let botMsg = "<p><b>FoodyBot:</b> " + botReply + "</p>";

    chatBox.innerHTML += botMsg;
    document.getElementById("user-input").value = "";
}

function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("menu")) {
        return "We have Pizza, Burger, Pasta!";
    } else if (input.includes("price")) {
        return "Prices start from ₹149.";
    } else if (input.includes("hello")) {
        return "Hi! Welcome to Spice Haven 🍽️";
    } else {
        return "Sorry, I didn't understand that.";
    }
}
