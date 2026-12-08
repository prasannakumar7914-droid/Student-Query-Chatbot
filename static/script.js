const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");


function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message");

    if (sender === "user") {

        messageDiv.classList.add("user-message");

        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;

    } else {

        messageDiv.classList.add("bot-message");

        messageDiv.innerHTML = `
            <div class="avatar">🤖</div>

            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
    }

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


async function sendMessage() {

    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Show user's message
    const userMessage = document.createElement("div");

    userMessage.className = "user";

    userMessage.innerHTML = `
        <strong>You:</strong>
        <p>${message}</p>
    `;

    chatBox.appendChild(userMessage);

    // Clear input
    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;


    // Show "Bot is typing..."
    const typingMessage = document.createElement("div");

    typingMessage.className = "bot";

    typingMessage.id = "typingMessage";

    typingMessage.innerHTML = `
        <strong>Bot:</strong>
        <p>Bot is typing... ⏳</p>
    `;

    chatBox.appendChild(typingMessage);

    chatBox.scrollTop = chatBox.scrollHeight;


    try {

        // Wait 1.5 seconds so the typing message is visible
        await new Promise(resolve => setTimeout(resolve, 5000));


        // Send message to Flask
        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });


        const data = await response.json();


        // Remove typing message
        const typing = document.getElementById("typingMessage");

        if (typing) {
            typing.remove();
        }


        // Display bot response
        const botMessage = document.createElement("div");

        botMessage.className = "bot";

        botMessage.innerHTML = `
            <strong>Bot:</strong>
            <p>${data.response}</p>
        `;

        chatBox.appendChild(botMessage);

        chatBox.scrollTop = chatBox.scrollHeight;


    } catch (error) {

        console.error("Error:", error);

        const typing = document.getElementById("typingMessage");

        if (typing) {
            typing.remove();
        }


        const errorMessage = document.createElement("div");

        errorMessage.className = "bot";

        errorMessage.innerHTML = `
            <strong>Bot:</strong>
            <p>Sorry, I could not connect to the chatbot.</p>
        `;

        chatBox.appendChild(errorMessage);
    }
}