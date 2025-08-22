/**
 * @fileoverview Chat-Funktionen
 */

// Chat-Funktionen initialisieren
document.addEventListener('DOMContentLoaded', async () => {
    
    // Warte auf Firebase-Initialisierung
    let retries = 0;
    const maxRetries = 50;
    
    while (!firebase.apps.length && retries < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, 100));
        retries++;
    }
    
    if (!firebase.apps.length) {
        return;
    }
    
    try {
        const db = firebase.database();
        const chatRef = db.ref('chats/messages');
        let messageListener = null;

        // Chat-Nachrichten speichern
        window.speichereChatNachricht = async function(userMessage, botResponse) {
            try {
                
                const messageRef = chatRef.push();
                const messageData = {
                    user: userMessage,
                    bot: botResponse,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                };
                
                await messageRef.set(messageData);
                return true;
            } catch (error) {
                throw error;
            }
        };

        // Chat-Nachrichten laden
        window.loadMessages = function(callback) {
            
            // Alten Listener entfernen, falls vorhanden
            if (messageListener) {
                chatRef.off('value', messageListener);
            }
            
            // Neuen Listener erstellen
            messageListener = chatRef.orderByChild('timestamp').limitToLast(50).on('value', (snapshot) => {
                const messages = [];
                snapshot.forEach((childSnapshot) => {
                    const message = childSnapshot.val();
                    if (message.user || message.bot) {
                        messages.push({
                            id: childSnapshot.key,
                            text: message.user || message.bot,
                            isUser: !!message.user,
                            timestamp: message.timestamp
                        });
                    }
                });
                if (typeof callback === 'function') {
                    callback(messages);
                }
            }, (error) => {
                
            });
        };

        // Chat-Verlauf anzeigen
        window.displayChatHistory = function(messages) {
            const chatbox = document.querySelector('.chatbox');
            if (!chatbox) {
                return;
            }

            // Chat leeren
            chatbox.innerHTML = '';
            
            // Sortiere Nachrichten nach Timestamp
            messages.sort((a, b) => a.timestamp - b.timestamp);

            messages.forEach(message => {
                const messageType = message.isUser ? 'outgoing' : 'incoming';
                const messageHtml = `
                    <li class="chat ${messageType}">
                        <div class="chat-content">
                            <p>${message.text}</p>
                        </div>
                    </li>
                `;
                chatbox.insertAdjacentHTML('beforeend', messageHtml);
            });

            // Scrolle zum Ende des Chats
            chatbox.scrollTop = chatbox.scrollHeight;
        };

        // Chat-Handler
        window.handleChatSubmit = async function(message) {
            if (!message.trim()) return;

            try {
                
                // Benutzer-Nachricht anzeigen
                const chatbox = document.querySelector('.chatbox');
                const userMessageHtml = `
                    <li class="chat outgoing">
                        <div class="chat-content">
                            <p>${message}</p>
                        </div>
                    </li>
                `;
                chatbox.insertAdjacentHTML('beforeend', userMessageHtml);
                chatbox.scrollTop = chatbox.scrollHeight;

                // ChatGPT-Antwort holen
                const response = await sendMessageToChatGPT(message);

                // Bot-Antwort anzeigen
                const botMessageHtml = `
                    <li class="chat incoming">
                        <div class="chat-content">
                            <p>${response}</p>
                        </div>
                    </li>
                `;
                chatbox.insertAdjacentHTML('beforeend', botMessageHtml);
                chatbox.scrollTop = chatbox.scrollHeight;

                // In Firebase speichern
                await speichereChatNachricht(message, response);

            } catch (error) {
                
                // Fehlermeldung anzeigen
                const errorMessageHtml = `
                    <li class="chat incoming">
                        <div class="chat-content">
                            <p>Entschuldigung, es gab einen Fehler bei der Verarbeitung Ihrer Nachricht.</p>
                        </div>
                    </li>
                `;
                const chatbox = document.querySelector('.chatbox');
                chatbox.insertAdjacentHTML('beforeend', errorMessageHtml);
                chatbox.scrollTop = chatbox.scrollHeight;
            }
        };

        // Initial Chat-Verlauf laden
        loadMessages(displayChatHistory);

    } catch (error) {
        
    }
});
