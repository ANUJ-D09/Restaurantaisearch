const form = document.getElementById("query-form");
const input = document.getElementById("user-query");
const chatBox = document.getElementById("chat-box");
const button = form.querySelector("button");

let previousResponseId = null;

function addMessage(message, sender) {
    const div = document.createElement("div");

    div.classList.add("message", sender);
    div.textContent = message;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

form.addEventListener("submit", async(event) => {
    event.preventDefault();

    const query = input.value.trim();

    if (!query) return;

    addMessage(query, "user");

    input.value = "";
    button.disabled = true;
    button.textContent = "Researching...";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                query: query,
                previousResponseId: previousResponseId
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        addMessage(data.answer, "assistant");

        previousResponseId = data.responseId;

    } catch (error) {
        addMessage("Error: " + error.message, "assistant");
    }

    button.disabled = false;
    button.textContent = "Search";
});