let btns = document.querySelectorAll(".button");

for (btn of btns) {

  btn.addEventListener("click", function (e) {
    let body = document.querySelector("body");  
    let color = e.target.id;

    if (color === "grey") {
        body.style.backgroundColor = "grey";
    }
    if (color === "white") {
        body.style.backgroundColor = "white";
    }
    if (color === "blue") {
        body.style.backgroundColor = "blue";
    }
    if (color === "yellow") {
        body.style.backgroundColor = "yellow";
    }
    
  });
}