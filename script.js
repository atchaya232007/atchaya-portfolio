
const menu = document.getElementById("menu");
const navLinks = document.querySelector("nav ul");

menu.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll("nav ul a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
