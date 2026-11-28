document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('myBtn');
    const title = document.getElementById('title');

    btn.addEventListener('click', () => {
        title.textContent = 'Hello, 网站开发！';
        title.style.color = 'blue';
    });
});
