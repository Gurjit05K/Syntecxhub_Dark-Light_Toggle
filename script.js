// DOM elements
const themeToggle = document.getElementById('theme-toggle');
const currentModeElement = document.getElementById('current-mode');
const resetButton = document.getElementById('reset-btn');
const htmlElement = document.documentElement;

// Initialize theme from localStorage or system preference
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        // Use saved theme from localStorage
        htmlElement.setAttribute('data-theme', savedTheme);
        themeToggle.checked = savedTheme === 'dark';
    } else {
        // Use system preference if no saved theme
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const systemTheme = prefersDark ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', systemTheme);
        themeToggle.checked = systemTheme === 'dark';
    }
    
    updateModeText();
}

// Toggle theme function
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Update the theme
    htmlElement.setAttribute('data-theme', newTheme);
    
    // Save to localStorage
    localStorage.setItem('theme', newTheme);
    
    // Update toggle state and text
    themeToggle.checked = newTheme === 'dark';
    updateModeText();
    
    // Add animation class for visual feedback
    document.body.classList.add('theme-changing');
    setTimeout(() => {
        document.body.classList.remove('theme-changing');
    }, 400);
}

// Update the current mode text
function updateModeText() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    currentModeElement.textContent = currentTheme === 'light' ? 'Light' : 'Dark';
    
    // Update toggle icons color based on theme
    const sunIcon = document.querySelector('.fa-sun');
    const moonIcon = document.querySelector('.fa-moon');
    
    if (currentTheme === 'light') {
        sunIcon.style.color = '#f39c12';
        moonIcon.style.color = '#95a5a6';
    } else {
        sunIcon.style.color = '#95a5a6';
        moonIcon.style.color = '#f1c40f';
    }
}

// Reset to system preference
function resetToSystemPreference() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const systemTheme = prefersDark ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', systemTheme);
    themeToggle.checked = systemTheme === 'dark';
    
    // Remove saved theme from localStorage
    localStorage.removeItem('theme');
    
    updateModeText();
    
    // Add animation class for visual feedback
    document.body.classList.add('theme-changing');
    setTimeout(() => {
        document.body.classList.remove('theme-changing');
    }, 400);
}

// Event Listeners
themeToggle.addEventListener('change', toggleTheme);

// Add keyboard support for the toggle
themeToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        themeToggle.checked = !themeToggle.checked;
        toggleTheme();
    }
});

resetButton.addEventListener('click', resetToSystemPreference);

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Only apply if user hasn't saved a preference
    if (!localStorage.getItem('theme')) {
        const newSystemTheme = e.matches ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newSystemTheme);
        themeToggle.checked = newSystemTheme === 'dark';
        updateModeText();
    }
});

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);