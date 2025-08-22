// API Konfiguration - Entwicklungsversion
// Verwendet lokale Konfiguration falls verfügbar, sonst Platzhalter
// Für Deployment wird diese Datei durch build.js ersetzt
const CONFIG = {
    // Firebase Konfiguration
    FIREBASE: {
        apiKey: (typeof LOCAL_CONFIG !== 'undefined' && LOCAL_CONFIG.FIREBASE) ? LOCAL_CONFIG.FIREBASE.apiKey : "YOUR_FIREBASE_API_KEY_HERE",
        authDomain: "chatbot-c7e54.firebaseapp.com",
        databaseURL: "https://chatbot-c7e54-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "chatbot-c7e54",
        storageBucket: "chatbot-c7e54.appspot.com",
        messagingSenderId: "1042605775651",
        appId: "1:1042605775651:web:f0d3c3e8c6c0c9a0f7b7c0"
    },
    
    // OpenAI Konfiguration
    OPENAI: {
        apiKey: (typeof LOCAL_CONFIG !== 'undefined' && LOCAL_CONFIG.OPENAI) ? LOCAL_CONFIG.OPENAI.apiKey : 'YOUR_OPENAI_API_KEY_HERE',
        model: 'gpt-3.5-turbo',
        temperature: 0.7
    }
};

// Exportiere Konfiguration
window.CONFIG = CONFIG;
