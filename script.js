let btn = document.querySelector("button");
let bulb = document.querySelector("img");
let main = document.querySelector("main");

let isOn = false;

btn.addEventListener("click", function () {
  if (isOn === false) {
    bulb.setAttribute("src", "ON.png");
    main.style.background = "radial-gradient(circle,rgba(246, 222, 26, 1) 0%, rgba(255, 255, 255, 1) 68%)";
    isOn = true;
  } else {
    bulb.setAttribute("src", "OFF.png");
    main.style.background = "none"; 
    isOn = false;
  }
});


