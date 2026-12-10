const sqr = document.querySelector("#sqr");

sqr.addEventListener("mouseenter", () => {
  const maxX = window.innerWidth - sqr.offsetWidth;
  const maxY = window.innerHeight - sqr.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  sqr.style.left = randomX + "px";
  sqr.style.top = randomY + "px";

  sqr.style.transform = "none";
});
