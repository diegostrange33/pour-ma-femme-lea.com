const targetWord = "iloveu";
const wordleForm = document.getElementById("wordleForm");
const wordleGuessInput = document.getElementById("wordleGuess");
const wordleFeedback = document.getElementById("wordleFeedback");
const wordleBoard = document.getElementById("wordleBoard");
const noteArea = document.getElementById("letterNote");
const imageGuessFeedback = document.getElementById("imageGuessFeedback");
const guessButtons = document.querySelectorAll(".guess-btn");
const galleryImage = document.getElementById("galleryImage");
const clueImage = document.querySelector(".image-guess img");
const prevPhotoButton = document.getElementById("prevPhoto");
const nextPhotoButton = document.getElementById("nextPhoto");
const photoCounter = document.getElementById("photoCounter");
const imageModal = document.getElementById("imageModal");
const imageModalImage = document.getElementById("imageModalImage");
const imageModalClose = document.querySelector(".image-modal-close");
const daysTogetherElement = document.getElementById("daysTogether");
const sendAnswersButton = document.getElementById("sendAnswersBtn");
const sendStatus = document.getElementById("sendStatus");
const favoriteDishInput = document.getElementById("favoriteDish");
const mostWantedFromMeInput = document.getElementById("mostWantedFromMe");
const ifIWasHereNowInput = document.getElementById("ifIWasHereNow");

let attempts = [];

function updateDaysTogether() {
  const startDate = new Date("2026-06-26T00:00:00");
  const today = new Date();
  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  daysTogetherElement.textContent = `${diffDays} jours`;
}

updateDaysTogether();
setInterval(updateDaysTogether, 60000);

function sendAnswersByEmail() {
  const email = "dmartinsanzsalucci@gmail.com";
  const answer1 = favoriteDishInput.value.trim() || "(pas de réponse)";
  const answer2 = mostWantedFromMeInput.value.trim() || "(pas de réponse)";
  const answer3 = ifIWasHereNowInput.value.trim() || "(pas de réponse)";

  const body = [
    "Réponses aux petites questions :",
    "",
    "1. Quel est ton plat favori ?",
    answer1,
    "",
    "2. Quel est la chose que tu veux le plus de ma part ?",
    answer2,
    "",
    "3. Si j’étais là maintenant, que ferais-tu ?",
    answer3,
  ].join("\n");

  const subject = encodeURIComponent("Réponses aux petites questions");
  const encodedBody = encodeURIComponent(body);
  window.location.href = `mailto:${email}?subject=${subject}&body=${encodedBody}`;
  sendStatus.textContent = "Le client mail s’est ouvert avec les réponses déjà préparées.";
}

sendAnswersButton.addEventListener("click", sendAnswersByEmail);

function openImageModal(src, alt) {
  imageModalImage.src = src;
  imageModalImage.alt = alt;
  imageModal.classList.add("is-open");
  document.body.classList.add("modal-open");
}

function closeImageModal() {
  imageModal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
}

[clueImage, galleryImage].forEach((img) => {
  if (!img) return;
  img.addEventListener("click", () => openImageModal(img.currentSrc || img.src, img.alt));
});

imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) {
    closeImageModal();
  }
});

imageModalClose.addEventListener("click", closeImageModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
  }
});

function evaluateGuess(guess) {
  const targetLetters = targetWord.split("");
  const guessLetters = guess.split("");
  const result = Array(guessLetters.length).fill(null);
  const remaining = [...targetLetters];

  guessLetters.forEach((letter, index) => {
    if (letter === targetLetters[index]) {
      result[index] = { letter, status: "correct" };
      remaining[index] = null;
    }
  });

  guessLetters.forEach((letter, index) => {
    if (result[index]) return;

    const targetIndex = remaining.findIndex((item) => item === letter);
    if (targetIndex !== -1) {
      result[index] = { letter, status: "present" };
      remaining[targetIndex] = null;
    } else {
      result[index] = { letter, status: "absent" };
    }
  });

  return result;
}

function renderWordle() {
  wordleBoard.innerHTML = "";

  attempts.forEach((attempt) => {
    const row = document.createElement("div");
    row.className = "wordle-row";

    attempt.result.forEach((item) => {
      const tile = document.createElement("div");
      tile.className = `wordle-tile ${item.status}`;
      tile.textContent = item.letter;
      row.appendChild(tile);
    });

    wordleBoard.appendChild(row);
  });
}

wordleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const guess = wordleGuessInput.value.trim().toLowerCase();

  if (!/^[a-z]+$/.test(guess) || guess.length !== targetWord.length) {
    wordleFeedback.textContent = "Le mot doit contenir 6 lettres, mon cœur.";
    return;
  }

  const result = evaluateGuess(guess);
  attempts.push({ guess, result });
  renderWordle();
  wordleGuessInput.value = "";

  if (guess === targetWord) {
    wordleFeedback.textContent = "Bravo, tu as trouvé le mot magique !";
  } else {
    wordleFeedback.textContent = "Encore un essai, mon amour.";
  }
});

const fixedNote = "Ma douce Léa, je pense à toi sans cesse... je veux passer le reste de mes jours avec toi, et je vais tout faire en mon pouvoir pour le faire et te rendre heureuse.";
noteArea.value = fixedNote;
noteArea.readOnly = true;

localStorage.setItem("loveNote", fixedNote);

guessButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isCorrect = button.dataset.correct === "true";
    button.classList.add(isCorrect ? "correct" : "wrong");
    imageGuessFeedback.textContent = isCorrect
      ? "Exactement, c’est un souvenir du jour qui a marquée le début de notre histoire."
      : "Presque… essaie encore, mon cœur.";
  });
});

const galleryImages = ["img2.jpg", "img3.jpg", "img4.png", "img5.jpg"];
let currentPhotoIndex = 0;

function updateGallery() {
  galleryImage.src = galleryImages[currentPhotoIndex];
  galleryImage.alt = `Souvenir ${currentPhotoIndex + 1}`;
  photoCounter.textContent = `${currentPhotoIndex + 1} / ${galleryImages.length}`;
}

prevPhotoButton.addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGallery();
});

nextPhotoButton.addEventListener("click", () => {
  currentPhotoIndex = (currentPhotoIndex + 1) % galleryImages.length;
  updateGallery();
});

updateGallery();
