// About.js

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // Load saved theme with smooth transition
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.src = 'https://cdn-icons-png.flaticon.com/512/581/581601.png'; // Moon icon for dark mode
        themeIcon.alt = 'Dark Mode';
    } else {
        themeIcon.src = 'https://cdn-icons-png.flaticon.com/512/869/869869.png'; // Sun icon for light mode
        themeIcon.alt = 'Light Mode';
    }

    themeToggle.addEventListener('click', () => {
        // Add a class for transition if needed, but CSS handles it
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeIcon.src = 'https://cdn-icons-png.flaticon.com/512/581/581601.png';
            themeIcon.alt = 'Dark Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.src = 'https://cdn-icons-png.flaticon.com/512/869/869869.png';
            themeIcon.alt = 'Light Mode';
            localStorage.setItem('theme', 'light');
        }
    });
});