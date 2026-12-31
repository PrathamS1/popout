let mode = "mouse";
let mouseX = 0;
let mouseY = 0;

function choose(button) {
    mode = button.dataset.preset;
    document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    document.getElementById('status').textContent = button.textContent;
}

function frame(time) {
    const seconds = time / 1000
    const amount = Number(document.getElementById('strength').value) * 0.0006
    if (mode === "mouse") {
        window.draw(mouseX * amount, mouseY * amount, 1.06, 0)
    } else if (mode === "orbit") {
        window.draw(Math.cos(seconds) * amount, Math.sin(seconds) * amount, 1.06, 0)
    } else if (mode === "sway") {
        window.draw(Math.sin(seconds) * amount, 0, 1.06, 0)
    } else if (mode === "push") {
        window.draw(0, 0, 1.2 - Math.cos(seconds) * 0.1, amount * 2 - Math.cos(seconds) * amount * 2)
    } else if (mode === "dolly") {
        window.draw(0, 0, 1.15, Math.sin(seconds) * amount * 4)
    }
    requestAnimationFrame(frame)
}

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth * 2 - 1
    mouseY = e.clientY / window.innerHeight * 2 - 1
})

document.querySelectorAll('button').forEach(b => b.addEventListener('click', () => choose(b)))

choose(document.querySelector('button'))

requestAnimationFrame(frame)
