document.getElementById('btn').addEventListener("click", function () {
    alert("ho jA bhai")
});

function random(max) {
    return Math.floor(Math.random() * (max + 1));
}

document.querySelector(".ghh").addEventListener("mouseover", function () {

    const Clr = `rgb(${random(100)} ${random(4)} ${random(78)})`;

    document.body.style.backgroundColor = Clr;
});







