const checkbox = document.getElementById('theme-checkbox');
const body = document.body;

checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
    }
});