# 🚀 Deployment Anleitung

## Problem: GitHub Pages + API Keys

GitHub blockiert API Keys auch im gh-pages Branch aus Sicherheitsgründen. 
Hier sind die besten Alternativen:

## ✅ Option 1: Netlify (Empfohlen)

### Schritt 1: Netlify Account
1. Gehe zu [netlify.com](https://netlify.com)
2. Melde dich mit deinem GitHub Account an

### Schritt 2: Site erstellen
1. Klicke "New site from Git"
2. Wähle GitHub als Provider
3. Wähle dein `AI-Chatbot` Repository
4. **Branch**: `main` (nicht gh-pages!)
5. **Build command**: `node build.js`
6. **Publish directory**: `dist`

### Schritt 3: Environment Variables setzen
1. Gehe zu Site Settings → Environment Variables
2. Füge hinzu:
   ```
   OPENAI_API_KEY = dein_openai_key_hier
   FIREBASE_API_KEY = dein_firebase_key_hier
   ```

### Schritt 4: Deploy
- Netlify baut automatisch bei jedem Push zu main
- Deine API Keys bleiben sicher in Environment Variables
- URL: `https://dein-site-name.netlify.app`

## ✅ Option 2: Vercel

### Schritt 1: Vercel Account
1. Gehe zu [vercel.com](https://vercel.com)
2. Melde dich mit GitHub an

### Schritt 2: Import Project
1. Klicke "New Project"
2. Import dein `AI-Chatbot` Repository
3. **Framework Preset**: Other
4. **Build Command**: `node build.js`
5. **Output Directory**: `dist`

### Schritt 3: Environment Variables
1. Füge Environment Variables hinzu:
   ```
   OPENAI_API_KEY
   FIREBASE_API_KEY
   ```

## ✅ Option 3: GitHub Pages mit Secrets (Workaround)

### Schritt 1: GitHub Actions Workflow
Erstelle `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Create config-local.js
      run: |
        cat > config-local.js << EOF
        const LOCAL_CONFIG = {
            FIREBASE: {
                apiKey: "${{ secrets.FIREBASE_API_KEY }}",
                authDomain: "chatbot-c7e54.firebaseapp.com",
                databaseURL: "https://chatbot-c7e54-default-rtdb.europe-west1.firebasedatabase.app",
                projectId: "chatbot-c7e54",
                storageBucket: "chatbot-c7e54.appspot.com",
                messagingSenderId: "1042605775651",
                appId: "1:1042605775651:web:f0d3c3e8c6c0c9a0f7b7c0"
            },
            OPENAI: {
                apiKey: '${{ secrets.OPENAI_API_KEY }}',
                model: 'gpt-3.5-turbo',
                temperature: 0.7
            }
        };
        window.LOCAL_CONFIG = LOCAL_CONFIG;
        EOF
    
    - name: Build
      run: node build.js
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

### Schritt 2: GitHub Secrets setzen
1. Gehe zu Repository Settings → Secrets and Variables → Actions
2. Füge hinzu:
   - `OPENAI_API_KEY`
   - `FIREBASE_API_KEY`

## 🎯 Empfehlung

**Netlify** ist am einfachsten und sichersten für dein Projekt!

1. ✅ Automatische Builds
2. ✅ Sichere Environment Variables  
3. ✅ Kostenlos für persönliche Projekte
4. ✅ Einfache Konfiguration
5. ✅ Gute Performance
