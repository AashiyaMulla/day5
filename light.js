var container = document.querySelector('#container')
var icon = document.querySelector('#icon')
var btn = document.querySelector('#btn')

btn.addEventListener('click', () => {
    if (container.classList.contains('off')) {
        container.classList.remove('off')
        container.classList.add('on')
        icon.classList.remove("ri-lightbulb-fill")
        icon.classList.add("ri-lightbulb-flash-line")
        btn.textContent = 'ON'
    } else {
        container.classList.remove('on')
        container.classList.add('off')
        icon.classList.remove("ri-lightbulb-flash-line")
        icon.classList.add("ri-lightbulb-fill")
        btn.textContent = 'OFF' 
    }
});