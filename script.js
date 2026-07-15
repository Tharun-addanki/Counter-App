let count = 0
function increase() {
    count++

    document.getElementById("count").textContent = count;
}

function decrease() {
    count--
    document.getElementById("count").textContent = count;

}
function reset() {
    count = 0

    document.getElementById("count").textContent = count;
}
function increase5() {
    count = count + 5
    document.getElementById("count").textContent = count;

}
function decrease5() {
    count = count - 5
    document.getElementById("count").textContent = count;

}
alert("hi tharun")
console.log("welcome tharun")