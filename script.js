const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
    // Toggle dark mode attribute
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        body.setAttribute('data-theme', 'light');
        toggleButton.textContent = '🌙';
    } else {
        body.setAttribute('data-theme', 'dark');
        toggleButton.textContent = '☀️';
    }
});