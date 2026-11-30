let display = document.getElementById("display")
let displaColor = document.getElementById("displa-color")

const colorCodeFormat = "0123456789abcdef"
const changeColor = () => {
    let colorCode = "#"
    for (let i = 0; i < 6; i++){
        let randNO = Math.floor(Math.random() * 16)
        colorCode += colorCodeFormat[randNO]
    }
    displaColor.innerHTML = colorCode
    display.style.backgroundColor = colorCode
}
changeColor()