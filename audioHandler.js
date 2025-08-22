class AudioHandler {
    constructor() {
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.stream = null;
        this.recognition = null;
        this.micButton = document.querySelector('.mic-btn');

        // Spracherkennung initialisieren
        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.setupSpeechRecognition();
        } else if ('SpeechRecognition' in window) {
            this.recognition = new SpeechRecognition();
            this.setupSpeechRecognition();
        } else {
            return;
        }

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.micButton.addEventListener('click', () => this.toggleRecording());
    }

    setupSpeechRecognition() {
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'de-DE';

        this.recognition.onstart = () => {
            this.micButton.classList.add('recording');
        };

        this.recognition.onend = () => {
            this.micButton.classList.remove('recording');
            this.isRecording = false;
        };

        this.recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            if (finalTranscript) {
                // Text an den Chat senden
                if (typeof window.handleChatSubmit === 'function') {
                    window.handleChatSubmit(finalTranscript);
                }
            }
        };

        this.recognition.onerror = (event) => {
            this.micButton.classList.remove('recording');
            this.isRecording = false;
        };
    }

    async startRecording() {
        try {
            if (this.recognition) {
                this.recognition.start();
                this.isRecording = true;
            } else {
                return;
            }
        } catch (error) {
            this.micButton.classList.remove('recording');
        }
    }

    stopRecording() {
        if (this.recognition && this.isRecording) {
            this.recognition.stop();
            this.isRecording = false;
            this.micButton.classList.remove('recording');
        }
    }

    toggleRecording() {
        if (!this.isRecording) {
            this.startRecording();
        } else {
            this.stopRecording();
        }
    }
}

// Globale Instanz erstellen
window.audioHandler = new AudioHandler();