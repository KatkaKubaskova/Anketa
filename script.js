const surveyElm = document.querySelector(".survey");
const formElm = document.querySelector("#survey-form");

const nameInput = document.querySelector("#name-input");
const topicInput = document.querySelector("#topic-input");
const difficultyInput = document.querySelector("#difficulty-input");

formElm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value;
  const topic = topicInput.value;
  const difficulty = difficultyInput.value;

  surveyElm.innerHTML = `
    <h1>Děkujeme!</h1>

    <p><strong>Jméno:</strong> ${name}</p>
    <p><strong>Oblíbené téma:</strong> ${topic}</p>
    <p><strong>Nejtěžší téma:</strong> ${difficulty}</p>

    <p>Vaše odpovědi byly úspěšně odeslány.</p>
  `;
});
