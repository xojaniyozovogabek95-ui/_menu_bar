const btn = document.querySelector("button")
const ctn = document.querySelector(".container")

btn.addEventListener("click", () => {
    ctn.classList.toggle("container1")
})