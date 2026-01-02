const cube = document.getElementById("cube");

let posX = 0;
let posY = 0;

document.addEventListener("keydown", function (move) {
  if (move.key === "w") {
    posY -= 10;
    cube.style.top = posY + "px";
  } else if (move.key === "s") {
    posY += 10;
    cube.style.top = posY + "px";
  } else if (move.key === "a") {
    posX -= 10;
    cube.style.left = posX + "px";
  } else if (move.key === "d") {
    posX += 10;
    cube.style.left = posX + "px";
  }

  cube.style.backgroundColor = getRandom();
});

function getRandom() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r} , ${g} , ${b})`;
}
