#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Erstelle Deployment-Version...');

// Erstelle dist Ordner
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// Dateien die kopiert werden sollen
const filesToCopy = [
    'index.html',
    'style.css',
    'script.js',
    'animations.js',
    'audioHandler.js',
    'themeSwitcher.js',
    'firebase-config.js',
    'database.rules.json'
];

// Ordner die kopiert werden sollen
const dirsToCopy = [
    'css',
    'themes',
    'Bilder'
];

// Kopiere Dateien
filesToCopy.forEach(file => {
    if (fs.existsSync(file)) {
        fs.copyFileSync(file, path.join(distDir, file));
        console.log(`✅ Kopiert: ${file}`);
    }
});

// Kopiere Ordner rekursiv
function copyDir(src, dest) {
    if (!fs.existsSync(src)) return;
    
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const files = fs.readdirSync(src);
    files.forEach(file => {
        const srcPath = path.join(src, file);
        const destPath = path.join(dest, file);
        
        if (fs.statSync(srcPath).isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    });
}

dirsToCopy.forEach(dir => {
    if (fs.existsSync(dir)) {
        copyDir(dir, path.join(distDir, dir));
        console.log(`✅ Kopiert: ${dir}/`);
    }
});

// Erstelle Deployment-Konfigurationen mit echten API Keys
console.log('🔑 Erstelle Deployment-Konfigurationen...');

// Lade Konfiguration (lokal oder Environment Variables)
let localConfig = null;

// Versuche Environment Variables (für Netlify/Vercel)
if (process.env.OPENAI_API_KEY && process.env.FIREBASE_API_KEY) {
    localConfig = {
        FIREBASE: {
            apiKey: process.env.FIREBASE_API_KEY,
            authDomain: "chatbot-c7e54.firebaseapp.com",
            databaseURL: "https://chatbot-c7e54-default-rtdb.europe-west1.firebasedatabase.app",
            projectId: "chatbot-c7e54",
            storageBucket: "chatbot-c7e54.appspot.com",
            messagingSenderId: "1042605775651",
            appId: "1:1042605775651:web:f0d3c3e8c6c0c9a0f7b7c0"
        },
        OPENAI: {
            apiKey: process.env.OPENAI_API_KEY,
            model: 'gpt-3.5-turbo',
            temperature: 0.7
        }
    };
    console.log('✅ Environment Variables geladen');
} else {
    // Fallback: Lokale Konfiguration
    try {
        const localConfigContent = fs.readFileSync('config-local.js', 'utf8');
        eval(localConfigContent.replace('window.LOCAL_CONFIG', 'localConfig'));
        console.log('✅ Lokale Konfiguration geladen');
    } catch (error) {
        console.error('❌ Keine Konfiguration gefunden:', error.message);
        console.log('💡 Erstelle Platzhalter-Version...');
    }
}

// Erstelle config.js für Deployment
const deployConfigContent = `// API Konfiguration für Deployment
const CONFIG = {
    // Firebase Konfiguration
    FIREBASE: {
        apiKey: "${localConfig?.FIREBASE?.apiKey || 'YOUR_FIREBASE_API_KEY_HERE'}",
        authDomain: "chatbot-c7e54.firebaseapp.com",
        databaseURL: "https://chatbot-c7e54-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "chatbot-c7e54",
        storageBucket: "chatbot-c7e54.appspot.com",
        messagingSenderId: "1042605775651",
        appId: "1:1042605775651:web:f0d3c3e8c6c0c9a0f7b7c0"
    },
    
    // OpenAI Konfiguration
    OPENAI: {
        apiKey: '${localConfig?.OPENAI?.apiKey || 'YOUR_OPENAI_API_KEY_HERE'}',
        model: 'gpt-3.5-turbo',
        temperature: 0.7
    }
};

// Exportiere Konfiguration
window.CONFIG = CONFIG;`;

fs.writeFileSync(path.join(distDir, 'config.js'), deployConfigContent);

// Erstelle chatGpt.js für Deployment
const deployChatGptContent = `// OpenAI API Konfiguration für Deployment
const OPENAI_API_KEY = '${localConfig?.OPENAI?.apiKey || 'YOUR_OPENAI_API_KEY_HERE'}';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

/**
 * Sendet eine Nachricht an die OpenAI API und erhält eine Antwort
 * @param {string} message - Die Benutzernachricht
 * @returns {Promise<string>} Die Antwort von ChatGPT
 */
async function sendMessageToChatGPT(message) {
    try {
        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': \`Bearer \${OPENAI_API_KEY}\`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'user',
                        content: message
                    }
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            throw new Error(\`HTTP error! status: \${response.status}\`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Fehler beim Senden der Nachricht an ChatGPT:', error);
        throw error;
    }
}`;

fs.writeFileSync(path.join(distDir, 'chatGpt.js'), deployChatGptContent);

// Erstelle initFirebase.js für Deployment
const deployFirebaseContent = `// Firebase Konfiguration für Deployment
const firebaseConfig = {
    apiKey: "${localConfig?.FIREBASE?.apiKey || 'YOUR_FIREBASE_API_KEY_HERE'}",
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
        window.database = firebase.database();
        console.log('Firebase erfolgreich initialisiert');
        
        return true;
    } catch (error) {
        console.error('Fehler beim Initialisieren von Firebase:', error);
        return false;
    }
}`;

fs.writeFileSync(path.join(distDir, 'initFirebase.js'), deployFirebaseContent);

// Aktualisiere index.html für Deployment (entferne config-local.js Referenz)
let indexContent = fs.readFileSync('index.html', 'utf8');
indexContent = indexContent.replace(
    /\s*<!-- Lokale Konfiguration \(falls vorhanden\) -->\s*\n\s*<script src="config-local\.js"[^>]*><\/script>\s*\n/,
    ''
);

fs.writeFileSync(path.join(distDir, 'index.html'), indexContent);

console.log('✅ Deployment-Konfigurationen erstellt');

// Erstelle README für Deployment
const deployReadme = `# AI-Chatbot - Deployment Version

Diese Version enthält die kompilierten Dateien für das Deployment.

## 🚀 Deployment

1. Lade alle Dateien in diesem Ordner auf deinen Webserver hoch
2. Stelle sicher, dass deine API Keys korrekt konfiguriert sind
3. Öffne index.html in deinem Browser

## 📁 Dateien

- \`index.html\` - Haupt-HTML-Datei
- \`config.js\` - API-Konfiguration mit echten Keys
- \`chatGpt.js\` - OpenAI Integration
- \`initFirebase.js\` - Firebase Konfiguration
- Weitere Assets und Styles

## ⚠️ Sicherheitshinweis

Diese Version enthält echte API Keys und sollte nur für Deployment verwendet werden.
Teile diese Dateien nicht öffentlich!
`;

fs.writeFileSync(path.join(distDir, 'README.md'), deployReadme);

console.log('');
console.log('🎉 Build erfolgreich abgeschlossen!');
console.log('📁 Deployment-Dateien sind in: ./dist/');
console.log('');
console.log('Nächste Schritte:');
console.log('1. Teste die App: cd dist && python3 -m http.server 8001');
console.log('2. Lade dist/ auf deinen Webserver hoch');
console.log('');

if (!localConfig) {
    console.log('⚠️  WARNUNG: Keine lokale Konfiguration gefunden!');
    console.log('   Erstelle config-local.js mit deinen API Keys für funktionsfähiges Deployment.');
}
