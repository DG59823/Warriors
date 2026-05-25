const buttons = document.querySelectorAll(".fact-btn");

buttons.forEach(button => {

  button.addEventListener("click", () => {

    const fact = button.nextElementSibling;

    if (fact.style.display === "block") {
      fact.style.display = "none";
      button.textContent = "Show Fun Fact";
    } else {
      fact.style.display = "block";
      button.textContent = "Hide Fun Fact";
    }

  });

});