const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const hint = document.querySelector(".hint");
const typedText = document.getElementById("typedText");

const message = "Иногда самые приятные моменты скрываются в маленьких сюрпризах. Пусть этот день подарит тебе много улыбок и тепла! 💗";

let timer;

 function typeMessage() {
    clearInterval(timer);
    typedText.textContent = "";

    let index = 0;

    timer = setInterval(() => {
        typedText.textContent += message[index];
        index++;

        if (index >= message.length) {
            clearInterval(timer);

            const galaxy = document.getElementById("galaxyScene");

            setTimeout(() => {
                galaxy.classList.remove("hidden");
                galaxy.classList.add("galaxy-visible");
            }, 800);
        }
    }, 55);
}

envelope.addEventListener("click", function() {
    envelope.classList.toggle("open");
    letter.classList.toggle("show");

    if (envelope.classList.contains("open")) {
        hint.textContent = "Для тебя с теплом ♡";
        typeMessage();
    } else {
        hint.textContent = "Нажми на конверт, чтобы открыть 💗";
        clearInterval(timer);
        typedText.textContent = "";

        const galaxy = document.getElementById("galaxyScene");
        galaxy.classList.add("hidden");
        galaxy.classList.remove("galaxy-visible");
    }
});
