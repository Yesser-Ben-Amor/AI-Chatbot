// OpenAI API Konfiguration
// API Key aus lokaler Konfiguration oder Platzhalter
const OPENAI_API_KEY = (typeof LOCAL_CONFIG !== 'undefined' && LOCAL_CONFIG.OPENAI) ? LOCAL_CONFIG.OPENAI.apiKey : 'YOUR_OPENAI_API_KEY_HERE';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Sendet eine Nachricht an die OpenAI API und erhält eine Antwort
 * @param {string} message - Die Benutzernachricht
 * @returns {Promise<string>} Die Antwort von ChatGPT
 */
async function sendMessageToChatGPT(message) {
    try {
        // Sende Nachricht an ChatGPT

        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'Du bist ein hilfreicher Assistent.'
                    },
                    {
                        role: 'user',
                        content: message
                    }
                ],
                temperature: 0.7,
                max_tokens: 150
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            // API Fehler
            if (response.status === 401) {
                throw new Error('API-Key ist ungültig oder abgelaufen. Bitte überprüfen Sie Ihren API-Key.');
            }
            throw new Error(`API Fehler: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        // Antwort erhalten

        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            throw new Error('Ungültiges Antwortformat von der API');
        }

        return data.choices[0].message.content.trim();
    } catch (error) {
        // Fehler beim Senden
        throw error;
    }
}

// ChatGPT-Funktion global verfügbar machen
window.sendMessageToChatGPT = sendMessageToChatGPT;
