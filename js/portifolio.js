function toggleMode() {
    const html = document.documentElement;
    html.classList.toggle("light");

    const img = document.querySelector(".profile-photo");

    if (html.classList.contains("light")) {
        img.setAttribute("src", "./img/f1.jpeg");
    } else {
        img.setAttribute("src", "./img/f2.jpeg");
    }
}