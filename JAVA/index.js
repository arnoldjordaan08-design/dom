
  let timer;

    document.getElementById("generateButton").onclick = function() {

      clearInterval(timer);

      let time = 3;
      let spellArea = document.getElementById("spellArea");

      spellArea.innerHTML = time;

      timer = setInterval(function() {

        time--;

        if (time > 0) {
          spellArea.innerHTML = time;
        } else {

          clearInterval(timer);

          let ingredients = document.querySelectorAll("#ingredientsList li");

          let random = Math.floor(Math.random() * ingredients.length);

          spellArea.innerHTML = " " + ingredients[random].innerHTML + " Magic! ";

          spellArea.style.backgroundColor =
            "#" + Math.floor(Math.random() * 16777215).toString(16);
        }

      }, 1000);

    };

   
    document.getElementById("resetButton").onclick = function() {

      clearInterval(timer);

      document.getElementById("spellArea").innerHTML = "";

      document.getElementById("spellArea").style.backgroundColor = "white";

    };
