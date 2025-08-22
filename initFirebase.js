// Firebase Konfiguration - verwendet lokale Konfiguration falls verfügbar
const firebaseConfig = {
    apiKey: (typeof LOCAL_CONFIG !== 'undefined' && LOCAL_CONFIG.FIREBASE) ? LOCAL_CONFIG.FIREBASE.apiKey : "YOUR_FIREBASE_API_KEY_HERE",
    authDomain: "chatbot-c7e54.firebaseapp.com",
    databaseURL: "https://chatbot-c7e54-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "chatbot-c7e54",
    storageBucket: "chatbot-c7e54.appspot.com",
    messagingSenderId: "1042605775651",
    appId: "1:1042605775651:web:f0d3c3e8c6c0c9a0f7b7c0"
};

// Firebase initialisieren
async function initializeFirebase() {
    try {
        // Firebase App initialisieren
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }

        // Datenbank-Referenz erstellen
        const database = firebase.database();
        
        // Aktiviere Persistenz für Offline-Unterstützung
        await database.goOnline();
        
        // Setze einen Listener für den Verbindungsstatus
        const connectedRef = database.ref('.info/connected');
        connectedRef.on('value', (snap) => {
            if (snap.val() === true) {
                console.log('Verbunden mit Firebase');
            } else {
                console.log('Nicht verbunden mit Firebase');
            }
        });

        return database;
    } catch (error) {
        console.error('Fehler bei der Firebase-Initialisierung:', error);
        throw error;
    }
}

// Initialisiere Firebase beim Laden der Seite
document.addEventListener('DOMContentLoaded', () => {
    initializeFirebase().catch(console.error);
});
