onload = () => {
    document.body.classList.remove("container");
  };

const wrapper = document.querySelector(".wrapper");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const cards = document.querySelectorAll(".letter");
let currentCard = 0;

// abrir envelope
openBtn.addEventListener("click", () => {
  wrapper.classList.add("open");
  openBtn.style.display = "none";
  closeBtn.style.display = "inline-block";
  currentCard = 0;
  cards[currentCard].classList.add("active");
});

// fechar envelope
closeBtn.addEventListener("click", () => {
  wrapper.classList.remove("open");
  closeBtn.style.display = "none";
  openBtn.style.display = "inline-block";
  cards.forEach(card => card.classList.remove("active"));
  currentCard = 0;
});

// clicar no cartão para ir para o próximo
cards.forEach(card => {
  card.addEventListener("click", () => {
    cards[currentCard].classList.remove("active");
    currentCard = (currentCard + 1) % cards.length;
    cards[currentCard].classList.add("active");
  });
});
