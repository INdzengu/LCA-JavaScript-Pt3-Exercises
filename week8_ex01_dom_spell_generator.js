let button = document.querySelector("#generateSpell");
let list = document.querySelector("#ingredientsList");
let spellArea = document.querySelector("#spellArea");

button.addEventListener("click", function () {
  const ingredients = list.querySelectorAll("li");

  let randomIngredient =
    ingredients[Math.floor(Math.random() * ingredients.length)].innerText;

  let dynamicColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
  spellArea.style.backgroundColor = dynamicColor;

  let countdown = 3;
  spellArea.innerText = countdown;

  const timer = setInterval(function () {
    countdown--;

    if (countdown > 0) {
      spellArea.innerText = countdown;
    } else {
      spellArea.textContent = randomIngredient;
      clearInterval(timer);
    }
  }, 1000);
});

let resetButton = document.createElement("button");
resetButton.innerText = "Reset";

resetButton.id = "resetButton";

resetButton.addEventListener("click", function () {
  spellArea.innerText = "";
});
document.body.append(resetButton);
