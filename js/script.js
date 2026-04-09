const chatMessages = document.getElementById("chatMessages")
const userInput = document.getElementById("userInput")
const sendBtn = document.getElementById("sendBtn")

const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.'
}

const addMessage = (text, sender) => {
    const message = document.createElement("div")
    message.classList.add("message", `message--${sender}`)

    const paragraph = document.createElement("p")
    paragraph.textContent = text

    message.appendChild(paragraph)
    chatMessages.appendChild(message)

    return message;
}

const getResponseBot = (text) => {
    if (!responses[text]) {
        return 'No entiendo eso, intenta con: hola, adiós, cómo estás.'
    }

    return responses[text]
}

const sendMeesage = () => {

    const userInputValue = userInput.value

    if (userInputValue.trim() === "") {
        return
    }

    const response = getResponseBot(userInputValue)

    addMessage(userInputValue, "user")
    const typingMessage = addMessage("El bot esta escribiendo", "typing")

    setTimeout(() => {
        typingMessage.remove()
        addMessage(response, "bot")
    }, 1000)

    userInput.value = ""
}

sendBtn.addEventListener("click", () => {
    sendMeesage()
})

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMeesage()
    }
})