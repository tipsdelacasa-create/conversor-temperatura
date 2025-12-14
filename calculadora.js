let temperatura = document.getElementById('temperatura')
let caf = document.getElementById('caf')
let fac = document.getElementById('fac')
let convertir = document.getElementById('convertir')
let resultado = document.getElementById('resultado')
let error = document.getElementById('error')
let cafe = false
let face = false
caf.onclick = () => {
    cafe = true
    face = false
}
fac.onclick = () => {
    face = true
    cafe = false
}
convertir.onclick = () => {
    if (face === true) {
        let fahrenheit = temperatura.value
        let celsius = (fahrenheit - 32) * 5/9
        let celsiuss = celsius.toFixed(2)
        resultado.textContent = celsiuss+'ºC'
        error.textContent = ''
    } else{
            if (cafe === true) {
        let celsius = temperatura.value
        let fahrenheit = celsius * 9/5 + 32
        let fahrenheits = fahrenheit.toFixed(2)
        resultado.textContent = fahrenheits+'ºF'
        error.textContent = ''
    } else {
        error.textContent = 'ERROR'
    }
}
}
