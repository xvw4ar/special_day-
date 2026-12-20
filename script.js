const longLetter = [
"December 20th will always have a special place in my heart.",
"It's funny how an ordinary day can turn into something you'll remember for a lifetime. I never knew that meeting you would lead to so many memories, feelings, and little moments that I'd end up cherishing.",
"Sometimes I wish I could go back and see us on that very first day, completely unaware of everything that was about to happen. I wish I could tell that version of myself how much this person would come to mean to her.",
"You've become one of my favorite parts of life, and there's something so beautiful about knowing that somewhere in this huge world, I got to meet you. Even the smallest things remind me of you, and I hope you never underestimate how much happiness your existence brings into my life.",
"I don't know what the future holds for us, but I know that I'm genuinely glad our paths crossed. You became someone I never expected to find, and I'm grateful for every moment that brought us here.",
"If I could go back to that day, knowing everything I know now, I'd still choose to meet you.",
"And if life gave me a thousand different beginnings, I think I'd still hope that one of them would lead me to you.",
"Happy anniversary of the day we met."
];

const hiddenMessages = [
"You're one of those people I'll always be glad I met.",
"I hope you know that you make my ordinary days feel less ordinary.",
"Sometimes, I wish you could see yourself through my eyes, just to understand how special you are to me.",
"If I could keep one moment on repeat, I'd probably choose one where I'm with you.",
"You've made your way into so many little corners of my thoughts.",
"You're a beautiful coincidence I wouldn't trade for anything.",
"If you ever have a bad day, remember that someone out here is always wishing you the best.",
"If I could go back to the day we met, I'd tell myself that someone very special was about to walk into my life.",
"Among all the turns life could have taken, I'm glad one of them led me to you.",
"If life gave me a thousand different beginnings, I'd still hope our paths would meet in every one.",
"There are still entire worlds to explore, and I hope we get lost in a few of them together.",
"If I could choose one constant in every changing chapter, it would be you.",
"Two different bodies, but one soul.",
"If my heart had a favorite place, I think it would be wherever you are.",
"You're my favorite thought in the middle of an ordinary day."
];

function chooseMessage() {
  const previous = Number(localStorage.getItem("dec20-last-message") || -1);
  let next = Math.floor(Math.random() * hiddenMessages.length);
  if (hiddenMessages.length > 1 && next === previous) {
    next = (next + 1 + Math.floor(Math.random() * (hiddenMessages.length - 1))) % hiddenMessages.length;
  }
  localStorage.setItem("dec20-last-message", String(next));
  localStorage.setItem("dec20-current-message", String(next));
}

if (document.body.classList.contains("intro-page")) chooseMessage();

const letterBox = document.getElementById("letterText");
if (letterBox) {
  let paragraphIndex = 0;
  let charIndex = 0;
  let currentParagraph = null;
  const speed = 22;

  function typeNext() {
    if (paragraphIndex >= longLetter.length) {
      document.getElementById("letterEnding").classList.remove("hidden");
      document.getElementById("hiddenLink").classList.remove("hidden");
      return;
    }
    if (!currentParagraph) {
      currentParagraph = document.createElement("p");
      currentParagraph.className = "paragraph";
      letterBox.appendChild(currentParagraph);
    }
    const paragraph = longLetter[paragraphIndex];
    currentParagraph.textContent = paragraph.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex >= paragraph.length) {
      paragraphIndex++;
      charIndex = 0;
      currentParagraph = null;
      setTimeout(typeNext, 380);
    } else {
      setTimeout(typeNext, speed);
    }
  }
  setTimeout(typeNext, 650);
}

const hiddenBox = document.getElementById("hiddenMessage");
if (hiddenBox) {
  let selected = Number(localStorage.getItem("dec20-current-message"));
  if (!Number.isInteger(selected) || selected < 0 || selected >= hiddenMessages.length) {
    chooseMessage();
    selected = Number(localStorage.getItem("dec20-current-message"));
  }
  hiddenBox.textContent = hiddenMessages[selected];
  hiddenBox.classList.add("message-reveal");
}
