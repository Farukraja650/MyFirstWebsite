
function showMessage() {
    alert("Welcome to Faruk's World!");
}
function toggleTheme() {
    document.body.classList.toggle("light-mode");
}
function toggleMenu() {
    document.querySelector("nav").classList.toggle("mobile-menu");
}

window.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll("nav a").forEach(function(link) {
        link.onclick = function() {
            document.querySelector("nav").classList.remove("mobile-menu");
        };
    });
});
function closeMenu() {
    document.querySelector("nav").classList.remove("mobile-menu");
}