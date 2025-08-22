// Matrix-Animation initialisieren
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext('2d');

    // Canvas-Größe an Fenster anpassen
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Initial und bei Fenstergrößenänderung
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Matrix-Animation
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        // Matrix-Effekt zeichnen
        for (let i = 0; i < drops.length; i++) {
            const text = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
                drops[i] = 0;
            
            drops[i]++;
        }
    }

    // Cyber-Animation
    function drawCyber() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        // Cyber-Grid zeichnen
        for (let i = 0; i < canvas.width; i += 30) {
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
        }
        
        for (let i = 0; i < canvas.height; i += 30) {
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
        }
        
        ctx.stroke();
        
        // Cyber-Partikel
        ctx.fillStyle = '#00ff00';
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const size = Math.random() * 3;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Terminal-Animation
    function drawTerminal() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = '16px monospace';
        
        // Terminal-Text
        const lines = [
            '> SYSTEM INITIALIZED',
            '> RUNNING DIAGNOSTICS',
            '> ALL SYSTEMS OPERATIONAL',
            '> READY FOR INPUT_'
        ];
        
        lines.forEach((line, index) => {
            ctx.fillText(line, 20, 30 + (index * 25));
        });
    }

    // Glass-Animation
    function drawGlass() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Glaseffekt
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0.2)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Glanzeffekte
        for (let i = 0; i < 5; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 100 + 50;
            
            const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
            glowGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
            glowGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.fillStyle = glowGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    // Animation basierend auf aktuellem Theme
    const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    function animate() {
        const currentTheme = document.body.className;
        
        switch(currentTheme) {
            case 'matrix-theme':
                drawMatrix();
                break;
            case 'cyber-theme':
                drawCyber();
                break;
            case 'terminal-theme':
                drawTerminal();
                break;
            case 'glass-theme':
                drawGlass();
                break;
            default:
                drawMatrix();
        }
        
        requestAnimationFrame(animate);
    }

    // Animation starten
    animate();
});