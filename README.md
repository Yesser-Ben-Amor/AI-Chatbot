# AI-Chatbot

Ein moderner AI-Chatbot mit verschiedenen Themes und Firebase-Integration.

## 🚀 Features

- Multiple AI-Modelle (GPT, Gemini, Claude, DeepSeek)
- Verschiedene UI-Themes (Business, Glass, Terminal, Cyber)
- Firebase-Integration für Chat-Verlauf
- Responsive Design
- Typing-Animationen

## 🔧 Installation & Setup

### 1. Repository klonen
```bash
git clone https://github.com/Yesser-Ben-Amor/AI-Chatbot.git
cd AI-Chatbot
```

### 2. Dependencies installieren (optional)
```bash
npm install
```

### 3. API Keys konfigurieren

**WICHTIG**: Niemals API Keys direkt im Code speichern!

#### Für Entwicklung:
Erstelle eine `config-local.js` Datei:
```javascript
const LOCAL_CONFIG = {
    FIREBASE: {
        apiKey: "dein_firebase_api_key_hier",
        // ... andere Firebase Konfiguration
    },
    OPENAI: {
        apiKey: 'dein_openai_api_key_hier',
        model: 'gpt-3.5-turbo',
        temperature: 0.7
    }
};
window.LOCAL_CONFIG = LOCAL_CONFIG;
```

### 4. Entwicklung starten
```bash
npm run dev
# oder
python3 -m http.server 8000
```

### 5. Für Deployment builden
```bash
npm run build
```
Dies erstellt eine `dist/` Ordner mit allen Dateien und echten API Keys für Deployment.

## 📁 Projektstruktur

```
AI-Chatbot/
├── index.html          # Haupt-HTML-Datei
├── script.js           # Haupt-JavaScript-Logik
├── style.css           # Haupt-Styles
├── config.js           # API-Konfiguration
├── chatGpt.js          # OpenAI API Integration
├── initFirebase.js     # Firebase Initialisierung
├── firebase-config.js  # Firebase Konfiguration
├── animations.js       # UI-Animationen
├── audioHandler.js     # Audio-Funktionalität
├── themeSwitcher.js    # Theme-Wechsler
├── css/themes/         # Theme-Dateien
│   ├── business.css
│   ├── glass.css
│   ├── terminal.css
│   └── cyber.css
└── .env               # Umgebungsvariablen (nicht in Git)
```

## 🎨 Themes

Der Chatbot unterstützt verschiedene Themes:
- **Business**: Professionelles Design
- **Glass**: Glasmorphismus-Effekt
- **Terminal**: Retro-Terminal-Look
- **Cyber**: Futuristisches Cyber-Design

## 🔒 Sicherheit

- API Keys werden nicht im Repository gespeichert
- `.env` Datei ist in `.gitignore` aufgenommen
- GitHub Secret Scanning aktiviert

## 🤝 Contributing

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📝 Lizenz

Dieses Projekt steht unter der MIT Lizenz.

## 👤 Autor

**Yesser Ben Amor**
- GitHub: [@Yesser-Ben-Amor](https://github.com/Yesser-Ben-Amor)

## ⚠️ Hinweise

- Stelle sicher, dass deine API Keys gültig sind
- Firebase-Regeln entsprechend konfigurieren
- Für Produktionsumgebung zusätzliche Sicherheitsmaßnahmen implementieren
