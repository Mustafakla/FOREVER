const sqr = document.querySelector(".sqr")

const renkler = ["yellow","red","blue","white","orange","purple"]

sqr.addEventListener("animationiteration", () => {
    const random = Math.floor(Math.random() * renkler.length);

    sqr.style.backgroundColor = renkler[random];
})