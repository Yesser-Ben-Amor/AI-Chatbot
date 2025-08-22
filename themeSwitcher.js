document.addEventListener('DOMContentLoaded', () => {
    const themes = ['matrix', 'business', 'terminal', 'glass'];
    const switchLabels = document.querySelectorAll('.switch-labels span');
    const body = document.body;
    let currentTheme = 'matrix';

    switchLabels.forEach((label, index) => {
        label.addEventListener('click', () => {
            // Aktive Klasse aktualisieren
            document.querySelector('.switch-labels .active').classList.remove('active');
            label.classList.add('active');

            // Slider-Position aktualisieren
            document.querySelector('.slider-highlight').style.transform = `translateX(${index * 100}%)`;

            // Theme ändern
            const theme = themes[index];
            body.classList.remove(`${currentTheme}-theme`);
            currentTheme = theme;
            body.classList.add(`${currentTheme}-theme`);
        });
    });
});
