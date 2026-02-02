const wordBank = [
  { word: "Accept", meaning: "Kabul Etmek" },
  { word: "Advice", meaning: "Tavsiye" },
  { word: "Alone", meaning: "Yalnız" },
  { word: "As Soon As Possible", meaning: "Bir An Önce, Olabildiğince Çabuk" },
  { word: "Attend", meaning: "Katılmak" },
  { word: "Back Up", meaning: "Destek Olmak" },
  { word: "Bond", meaning: "Bağ" },
  { word: "Boring", meaning: "Sıkıcı" },
  { word: "Break Promise", meaning: "Sözünü Tutmamak" },
  { word: "Buddy", meaning: "Arkadaş" },
  { word: "Busy", meaning: "Meşgul, Yoğun" },
  { word: "Calm", meaning: "Sakin" },
  { word: "City Hall", meaning: "Belediye Binası" },
  { word: "Combination", meaning: "Birleşim" },
  { word: "Come Over", meaning: "Uğramak, Ziyaret Etmek" },
  { word: "Cool", meaning: "Havalı" },
  { word: "Count On", meaning: "Güvenmek" },
  { word: "Definition", meaning: "Tanım" },
  { word: "Depend On", meaning: "Güvenmek" },
  { word: "Describe", meaning: "Tarif Etmek" },
  { word: "Different", meaning: "Farklı" },
  { word: "Discuss", meaning: "Tartışmak" },
  { word: "Dishonesty", meaning: "Yalancılık" },
  { word: "Duty", meaning: "Görev" },
  { word: "Etcetera (Etc)", meaning: "Ve Benzeri" },
  { word: "Excuse", meaning: "Mazeret, Bahane" },
  { word: "Fair", meaning: "Adil" },
  { word: "Fashionable", meaning: "Modaya Uygun" },
  { word: "Feeling", meaning: "His" },
  { word: "For Life", meaning: "Ömür Boyu" },
  { word: "Friendship", meaning: "Arkadaşlık" },
  { word: "Full / Stuffed", meaning: "Tok" },
  { word: "Funny", meaning: "Eğlenceli" },
  { word: "Generation", meaning: "Kuşak, Nesil" },
  { word: "Get On Well (With)", meaning: "Biriyle İyi Anlaşmak" },
  { word: "Give", meaning: "Vermek" },
  { word: "Guest", meaning: "Misafir" },
  { word: "Have A Lot In Common", meaning: "Birçok Ortak Özelliği Olmak" },
  { word: "Helpmate", meaning: "Yardımcı, Can Yoldaşı" },
  { word: "Honest", meaning: "Dürüst" },
  { word: "Idea", meaning: "Fikir" },
  { word: "Important", meaning: "Önemli" },
  { word: "Individual", meaning: "Bireysel" },
  { word: "Interest", meaning: "İlgi, İlgi Alanı, Merak" },
  { word: "Introduce", meaning: "Tanıtmak, Tanıştırmak" },
  { word: "Invitation", meaning: "Davet" },
  { word: "Invite", meaning: "Davet Etmek" },
  { word: "Join", meaning: "Katılmak" },
  {
    word: "Laid-Back",
    meaning: "Rahat Kimse, Tasasız, Sakin, Acelesiz",
  },
  { word: "Lie", meaning: "Yalan, Yalan Söylemek" },
  { word: "Like", meaning: "Gibi, Sevmek" },
  { word: "Live", meaning: "Yaşamak" },
  { word: "Look After", meaning: "… İle İlgilenmek" },
  { word: "Loyalty", meaning: "Sadakat" },
  { word: "Mate", meaning: "Arkadaş, Ahbap" },
  { word: "Mean", meaning: "Cimri" },
  { word: "Meet", meaning: "Görüşmek, Buluşmak, Tanışmak" },
  { word: "Movie Theatre", meaning: "Sinema" },
  { word: "Need", meaning: "İhtiyaç Duymak" },
  { word: "Neighbour", meaning: "Komşu" },
  { word: "Personal Trait", meaning: "Kişilik Özelliği" },
  { word: "Occur", meaning: "Meydana Gelmek" },
  { word: "Offer", meaning: "Teklif Etmek" },
  { word: "On Time", meaning: "Vaktinde, Tam Zamanında" },
  { word: "Opinion", meaning: "Fikir" },
  { word: "Outgoing", meaning: "Dışa Dönük, Sosyal" },
  { word: "Personality", meaning: "Kişilik" },
  { word: "Prefer", meaning: "Tercih Etmek" },
  { word: "Prepare", meaning: "Hazırlamak" },
  { word: "Priceless", meaning: "Paha Biçilmez" },
  { word: "Promise", meaning: "Söz Vermek" },
  { word: "Refuse", meaning: "Reddetmek" },
  { word: "Relatable", meaning: "Güvenilir" },
  { word: "Rely On", meaning: "Güvenmek" },
  { word: "Respect", meaning: "Saygı Duymak" },
  { word: "Respectful", meaning: "Saygılı" },
  { word: "Same", meaning: "Aynı" },
  { word: "Secret", meaning: "Sır" },
  { word: "Self-Discipline", meaning: "Öz Disiplinli" },
  { word: "Share", meaning: "Paylaşmak" },
  { word: "Similar", meaning: "Benzer" },
  { word: "Snack", meaning: "Atıştırmalık" },
  { word: "Solemn", meaning: "Ağırbaşlı, Ciddi" },
  { word: "Support", meaning: "Desteklemek, Yardım Etmek" },
  { word: "Supportive", meaning: "Destekleyici" },
  { word: "Survive", meaning: "Hayatta Kalmak" },
  { word: "Tell Lie", meaning: "Yalan Söylemek" },
  { word: "Text", meaning: "Mesaj Yazmak" },
  { word: "Thrilling", meaning: "Heyecan Verici" },
  { word: "Together", meaning: "Birlikte" },
  { word: "Treasure", meaning: "Hazine" },
  { word: "Trust", meaning: "Güvenmek" },
  { word: "Unconditional", meaning: "Koşulsuz" },
  { word: "Understand", meaning: "Anlamak" },
  { word: "Visit", meaning: "Ziyaret Etmek" },
  { word: "Why Not", meaning: "Neden Olmasın" },
];

const synonymGroups = [
  ["Trust", "Rely On", "Depend On", "Count On"],
  ["Friendship", "Bond"],
  ["Buddy", "Mate"],
  ["Support", "Back Up"],
  ["Invite", "Invitation"],
  ["Attend", "Join"],
  ["Honest", "Respectful"],
  ["Calm", "Laid-Back"],
  ["Same", "Similar"],
  ["Lie", "Tell Lie"],
  ["Idea", "Opinion"],
  ["Come Over", "Visit"],
];

const antonymPairs = [
  ["Accept", "Refuse"],
  ["Honest", "Dishonesty"],
  ["Same", "Different"],
  ["Busy", "Laid-Back"],
  ["Boring", "Thrilling"],
  ["Promise", "Break Promise"],
  ["Support", "Refuse"],
  ["Calm", "Outgoing"],
];

const practiceTypeSelect = document.getElementById("practice-type");
const contentTypeSelect = document.getElementById("content-type");
const newRoundButton = document.getElementById("new-round");
const matchingPanel = document.getElementById("matching-panel");
const quizPanel = document.getElementById("quiz-panel");
const promptList = document.getElementById("prompt-list");
const optionList = document.getElementById("option-list");
const matchingInstructions = document.getElementById("matching-instructions");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuestionButton = document.getElementById("next-question");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

let currentQuiz = null;
let score = 0;
let totalQuestions = 0;

const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const takeSample = (array, size) => shuffle(array).slice(0, size);

const buildMeaningRound = () =>
  takeSample(wordBank, 5).map((item) => ({
    prompt: item.word,
    answer: item.meaning,
  }));

const buildSynonymRound = () =>
  takeSample(synonymGroups, 5).map((group) => ({
    prompt: group[0],
    answer: group[1],
  }));

const buildAntonymRound = () =>
  takeSample(antonymPairs, 5).map(([left, right]) => ({
    prompt: left,
    answer: right,
  }));

const buildRound = () => {
  const contentType = contentTypeSelect.value;
  if (contentType === "synonym") {
    return buildSynonymRound();
  }
  if (contentType === "antonym") {
    return buildAntonymRound();
  }
  return buildMeaningRound();
};

const buildQuizQuestion = (round) => {
  const contentType = contentTypeSelect.value;
  const question = takeSample(round, 1)[0];
  const optionPool =
    contentType === "meaning"
      ? wordBank.map((item) => item.meaning)
      : contentType === "synonym"
        ? synonymGroups.flat()
        : antonymPairs.flat();
  let options = [question.answer];
  const wrongAnswers = optionPool.filter((item) => item !== question.answer);
  while (options.length < 4 && wrongAnswers.length) {
    const randomPick =
      wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)];
    if (!options.includes(randomPick)) {
      options.push(randomPick);
    }
  }
  options = options.sort(() => Math.random() - 0.5);
  return {
    ...question,
    options,
  };
};

const updateProgress = () => {
  progressText.textContent = `Toplam doğru: ${score} / ${totalQuestions}`;
  const percent = totalQuestions ? (score / totalQuestions) * 100 : 0;
  progressFill.style.width = `${Math.min(percent, 100)}%`;
};

const renderMatching = (round) => {
  promptList.innerHTML = "";
  optionList.innerHTML = "";

  matchingInstructions.textContent =
    contentTypeSelect.value === "meaning"
      ? "İngilizce kelimeyi doğru Türkçe anlamıyla eşleştirin."
      : contentTypeSelect.value === "synonym"
        ? "İngilizce kelimeyi eş anlamlısıyla eşleştirin."
        : "İngilizce kelimeyi zıt anlamlısıyla eşleştirin.";

  const selected = new Map();

  const renderCard = (container, item, isPrompt = false) => {
    const card = document.createElement("div");
    card.className = "card";
    const label = document.createElement("span");
    label.textContent = item;
    const button = document.createElement("button");
    button.textContent = isPrompt ? "Seç" : "Eşleştir";
    card.append(label, button);
    container.append(card);
    return { card, button };
  };

  const promptCards = round.map((item) => {
    const { card, button } = renderCard(promptList, item.prompt, true);
    button.addEventListener("click", () => {
      promptCards.forEach((prompt) => prompt.card.classList.remove("active"));
      card.classList.add("active");
      selected.set("prompt", item);
    });
    return { card, item };
  });

  const optionPool =
    contentTypeSelect.value === "meaning"
      ? wordBank.map((item) => item.meaning)
      : contentTypeSelect.value === "synonym"
        ? synonymGroups.flat()
        : antonymPairs.flat();
  const options = shuffle([
    ...round.map((item) => item.answer),
    ...takeSample(optionPool, 2),
  ]).slice(0, 6);

  options.forEach((option) => {
    const { card } = renderCard(optionList, option, false);
    card.addEventListener("click", () => {
      const currentPrompt = selected.get("prompt");
      if (!currentPrompt) return;
      const isCorrect = option === currentPrompt.answer;
      card.classList.add(isCorrect ? "correct" : "incorrect");
      promptCards
        .find((prompt) => prompt.item.prompt === currentPrompt.prompt)
        ?.card.classList.add(isCorrect ? "correct" : "incorrect");
      if (isCorrect) {
        score += 1;
      }
      totalQuestions += 1;
      updateProgress();
      selected.delete("prompt");
    });
  });
};

const renderQuizQuestion = (question) => {
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  quizQuestion.textContent = question.prompt;

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => {
      const isCorrect = option === question.answer;
      button.classList.add(isCorrect ? "correct" : "incorrect");
      quizFeedback.textContent = isCorrect
        ? "Harika! Doğru cevap."
        : `Doğru cevap: ${question.answer}`;
      if (isCorrect) {
        score += 1;
      }
      totalQuestions += 1;
      updateProgress();
      [...quizOptions.children].forEach((child) =>
        child.setAttribute("disabled", "true")
      );
    });
    quizOptions.append(button);
  });
};

const startMatching = () => {
  matchingPanel.classList.remove("hidden");
  quizPanel.classList.add("hidden");
  const round = buildRound();
  renderMatching(round);
};

const startQuiz = () => {
  matchingPanel.classList.add("hidden");
  quizPanel.classList.remove("hidden");
  const round = buildRound();
  currentQuiz = buildQuizQuestion(round);
  renderQuizQuestion(currentQuiz);
};

const startNewRound = () => {
  if (practiceTypeSelect.value === "matching") {
    startMatching();
  } else {
    startQuiz();
  }
};

nextQuestionButton.addEventListener("click", () => {
  const round = buildRound();
  currentQuiz = buildQuizQuestion(round);
  renderQuizQuestion(currentQuiz);
});

newRoundButton.addEventListener("click", startNewRound);
practiceTypeSelect.addEventListener("change", startNewRound);
contentTypeSelect.addEventListener("change", startNewRound);

updateProgress();
startNewRound();
