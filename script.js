document.getElementById("menu-toggle").addEventListener("click", function () {
    document.getElementById("nav").classList.toggle("show");
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
        document.getElementById(link.dataset.section).classList.add("active");
        document.getElementById("nav").classList.remove("show");
    });
});
