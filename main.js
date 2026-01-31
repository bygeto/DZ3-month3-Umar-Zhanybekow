const red = document.querySelector('.red')
const yellow = document.querySelector('.yellow')
const green = document.querySelector('.green')

const text = document.querySelector('.text')

red.addEventListener("click", function () {
    text.innerText = 'Stop'
})
yellow.addEventListener("click", function () {
    text.innerText = 'Waiting'
})
green.addEventListener("click", function () {
    text.innerText = 'Go'
})