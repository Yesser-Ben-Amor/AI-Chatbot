// Chat-Interface initialisieren
document.addEventListener('DOMContentLoaded', async function() {
    // Model Buttons
    const modelButtons = document.querySelectorAll('.model-btn');
    
    modelButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Entferne active von allen Buttons
            modelButtons.forEach(btn => btn.classList.remove('active'));
            // Füge active zum geklickten Button hinzu
            button.classList.add('active');
        });
    });

    // AI Switcher
    const aiSwitch = document.querySelector('.ai-switcher');
    const aiLabels = aiSwitch?.querySelectorAll('.switch-labels-ai span');
    const models = ['gpt', 'gemini', 'claude', 'deepsek'];
    let currentModelIndex = 0;

    if (aiSwitch && aiLabels) {
        // Setze initiales Modell
        aiSwitch.dataset.model = models[0];
        
        aiSwitch.addEventListener('click', (e) => {
            const clickedLabel = e.target.closest('.switch-labels-ai span');
            if (!clickedLabel) return;

            // Finde den Index des geklickten Labels
            const newIndex = Array.from(aiLabels).indexOf(clickedLabel);
            if (newIndex === -1) return;

            // Update aktives Label
            aiLabels.forEach(label => label.classList.remove('active'));
            clickedLabel.classList.add('active');

            // Update Modell
            currentModelIndex = newIndex;
            aiSwitch.dataset.model = models[currentModelIndex];
        });
    }

    const chatbox = document.querySelector('.chatbox');
    const textarea = document.querySelector('.chat-input textarea');
    const sendButton = document.querySelector('#send-btn');
    const chatbotToggler = document.querySelector('.chatbot-toggler');
    const closeBtn = document.querySelector('.close-btn');

    if (!chatbox || !textarea || !sendButton || !chatbotToggler || !closeBtn) {
        return;
    }

    // Typing-Animation hinzufügen
    function addTypingAnimation() {
        const html = `
            <li class="chat incoming">
                <div class="chat-content">
                    <div class="typing-animation">
                        <div class="dot" style="--delay: 0.2s"></div>
                        <div class="dot" style="--delay: 0.3s"></div>
                        <div class="dot" style="--delay: 0.4s"></div>
                    </div>
                </div>
            </li>
        `;
        chatbox.insertAdjacentHTML('beforeend', html);
        chatbox.scrollTop = chatbox.scrollHeight;
        return chatbox.lastElementChild;
    }

    // Chat-Nachricht hinzufügen
    function addChatMessage(message, type) {
        const html = `
            <li class="chat ${type}">
                <div class="chat-content">
                    <p>${message}</p>
                </div>
            </li>
        `;
        chatbox.insertAdjacentHTML('beforeend', html);
        chatbox.scrollTop = chatbox.scrollHeight;
    }

    // Nachricht senden
    async function handleSubmit() {
        const inputText = textarea.value.trim();
        if (!inputText) return;

        // UI zurücksetzen
        textarea.value = '';
        textarea.style.height = 'auto';

        try {
            // Benutzer-Nachricht anzeigen
            addChatMessage(inputText, "outgoing");

            // Typing-Animation hinzufügen
            const typingElement = addTypingAnimation();

            // ChatGPT-Antwort holen
            const response = await window.sendMessageToChatGPT(inputText);

            // Typing-Animation entfernen
            typingElement.remove();

            // Antwort anzeigen
            if (response) {
                addChatMessage(response, "incoming");

                // Chat-Verlauf speichern
                if (typeof window.speichereChatNachricht === 'function') {
                    try {
                        await window.speichereChatNachricht(inputText, response);
                    } catch (error) {
                    }
                }
            }
        } catch (error) {
            addChatMessage("Entschuldigung, es gab einen Fehler bei der Verarbeitung Ihrer Nachricht.", "incoming");
        }
    }

    // Chat-Verlauf anzeigen
    function displayChatHistory(messages) {
        if (!messages) return;
        
        const chatbox = document.querySelector('.chatbox');
        if (!chatbox) return;

        messages.forEach(msg => {
            if (msg.user) {
                addChatMessage(msg.user, 'outgoing');
            }
            if (msg.bot) {
                addChatMessage(msg.bot, 'incoming');
            }
        });
    }

    // Event-Listener
    textarea.addEventListener('input', () => {
        textarea.style.height = 'auto';
        textarea.style.height = (textarea.scrollHeight > 180 ? 180 : textarea.scrollHeight) + 'px';
    });

    textarea.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    });

    sendButton.addEventListener('click', handleSubmit);
    
    // Chat ein-/ausblenden
    chatbotToggler.addEventListener('click', () => {
        document.body.classList.toggle('show-chatbot');
        // Chat leeren beim Öffnen
        if (document.body.classList.contains('show-chatbot')) {
            chatbox.innerHTML = '';
            if (typeof loadMessages === 'function') {
                loadMessages(displayChatHistory);
            }
        }
    });
    
    closeBtn.addEventListener('click', () => {
        document.body.classList.remove('show-chatbot');
        // Chat leeren beim Schließen
        chatbox.innerHTML = '';
    });

    if (typeof loadMessages === 'function') {
        loadMessages(displayChatHistory);
    }
});