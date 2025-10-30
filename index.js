const input = document.getElementById("input-El")
const convert = document.querySelector(".convert")
const length = document.querySelector(".len")
const volume = document.querySelector(".vol")
const mass = document.querySelector(".mas")

convert.addEventListener("click", function(){
    let feet = input.value * 3.28084
    feet = feet.toFixed(3)

    let meters = input.value * 0.3048
    meters = meters.toFixed(3)
    length.innerHTML = `${input.value} meters = ${feet} feet | ${input.value} feet = ${meters} meters`
    localStorage.setItem("length", length.innerHTML)

    let liter = input.value * 0.264172
    liter = liter.toFixed(3)

    let gal = input.value * 3.78541
    gal = gal.toFixed(3)
    volume.innerHTML = `${input.value} liters = ${liter} gal | ${input.value} gal = ${gal} liters`
    localStorage.setItem("volume", volume.innerHTML)
    
    let kilos = input.value * 2.20462
    kilos = kilos.toFixed(3)

    let pounds = input.value * 0.453592
    pounds = pounds.toFixed(3)
    mass.innerHTML = `${input.value} kilos = ${kilos} pounds | ${input.value} pounds = ${pounds} kilos`
    localStorage.setItem("mass", mass.innerHTML)

    input.value = ""
})

window.addEventListener("load", function(){
    let lenitem = localStorage.getItem("length")
    let volitem = localStorage.getItem("volume")
    let massitem = localStorage.getItem("mass")
    length.innerHTML = lenitem 
    volume.innerHTML = volitem
    mass.innerHTML = massitem
})
