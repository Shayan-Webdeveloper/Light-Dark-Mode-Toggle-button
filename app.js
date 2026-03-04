let darkModeBtn = document.querySelector(".fa-moon")
let lightModeBtn = document.querySelector(".fa-sun")
let body = document.querySelector("body")
let toggleBtn = document.querySelector(".toggle-btn")

function setDarkMode() {
    body.style.backgroundColor = "black"
    body.style.color = "white"
    body.style.transition = "background-color 0.5s ease"
    lightModeBtn.style.color = "black"
    darkModeBtn.style.color = "black"
    toggleBtn.style.backgroundColor = "white"
    toggleBtn.classList.add("active")
}

function setLightMode() {
    body.style.backgroundColor = "white"
    body.style.transition = "background-color 0.5s ease"
    document.body.style.color = "black"
    lightModeBtn.style.color = "white"
    darkModeBtn.style.color = "white"
    toggleBtn.style.backgroundColor = "black"
    toggleBtn.classList.remove("active")
}

darkModeBtn.addEventListener("click", setDarkMode)
lightModeBtn.addEventListener("click", setLightMode)