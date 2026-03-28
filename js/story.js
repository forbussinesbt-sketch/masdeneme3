function getStoryId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id")) || 1;
}

/* =========================
   LOAD
========================= */

function loadStory() {
  const id = getStoryId();
  const story = STORIES.find(s => s.id === id);

  if (!story) {
    document.body.innerHTML = "Hikaye bulunamadı.";
    console.error("Story bulunamadı:", id);
    return;
  }

  renderStory(story);
  setInitialActive();
}

function renderStory(story) {
  const container = document.getElementById("story-container");

  story.scenes.forEach(scene => {
    const section = document.createElement("section");

    // 🎨 mood class ekle
    if (scene.mood) {
      section.classList.add("mood-" + scene.mood);
    }

    // 🖼 image varsa
    if (scene.type === "image") {
      section.innerHTML = `
        <div class="img-box">
          <img src="${scene.src}">
        </div>
        ${scene.content ? `<div class="txt-box">${scene.content}</div>` : ""}
      `;
    }

    // ✍️ sadece text
    if (scene.type === "text") {
      section.innerHTML = `
        <div class="txt-box">${scene.content}</div>
      `;
    }

    container.appendChild(section);
  });

  renderPassword(story.password);
}

/* =========================
   ŞİFRE ALANI
========================= */

function renderPassword(password) {
  const section = document.createElement("section");
  section.classList.add("lock-section");

  section.innerHTML = `
    <div class="lock-box">

      <p class="lock-line">
        Hatırladığın kelimeyi yaz.
      </p>

      <div class="code-input" id="code-input"></div>

      <p id="err" class="lock-error"></p>

    </div>
  `;

  document.getElementById("story-container").appendChild(section);

  createCodeInputs(password.length);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      checkPassword(password);
    }
  });
}

/* =========================
   KUTU INPUT
========================= */

function createCodeInputs(length) {
  const container = document.getElementById("code-input");

  for (let i = 0; i < length; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 1;
    input.classList.add("code-box");

    input.addEventListener("input", () => {
      if (input.value && input.nextElementSibling) {
        input.nextElementSibling.focus();
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && input.previousElementSibling) {
        input.previousElementSibling.focus();
      }
    });

    container.appendChild(input);
  }

  // ❌ BURASI KALDIRILDI (ASIL PROBLEM BUYDU)
  // container.firstChild.focus();
}

/* =========================
   ŞİFRE KONTROL
========================= */

function checkPassword(correct) {
  const inputs = document.querySelectorAll(".code-box");

  let val = "";
  inputs.forEach(i => val += i.value);

  val = val
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/\s/g, "");

  if (val === correct) {
    window.location.href = "letters.html";
  } else {
    const err = document.getElementById("err");
    err.innerText = "Hatırlayamadın.";

    if (navigator.vibrate) navigator.vibrate(100);

    setTimeout(() => err.innerText = "", 2000);
  }
}

/* =========================
   SCROLL
========================= */

function handleScroll() {
  let activeSection = null;

  document.querySelectorAll("section").forEach(s => {
    const r = s.getBoundingClientRect();

    if (r.top > -window.innerHeight / 2 && r.top < window.innerHeight / 2) {
      s.classList.add("active");
      activeSection = s;
    } else {
      s.classList.remove("active");
    }
  });

  // 🔥 aktif sahnenin moodunu al
  if (activeSection) {
    const moodClass = [...activeSection.classList].find(c => c.startsWith("mood-"));

    if (moodClass) {
      const mood = moodClass.replace("mood-", "");
      applyMoodToBody(mood);
    } else {
      applyMoodToBody("neutral");
    }
  }
}

/* =========================
   İLK SAHNE
========================= */

function setInitialActive() {
  const sections = document.querySelectorAll("section");

  if (sections.length > 0) {
    sections[0].classList.add("active");
  }
}

/* =========================
   INIT
========================= */

loadStory();

const container = document.getElementById("story-container");

if (container) {
  container.addEventListener("scroll", handleScroll);
}
function applyMoodToBody(mood) {
  const body = document.body;

  switch (mood) {
    case "love":
      body.style.background = "#f7e6ea"; // pembe-krem
      break;

    case "sad":
      body.style.background = "#e6eef7"; // buz mavi
      break;

    case "dark":
      body.style.background = "#e0e0e0"; // gri
      break;

    case "calm":
      body.style.background = "#e8f5ef"; // yeşilimsi
      break;

    case "hope":
      body.style.background = "#fff3dc"; // sarı krem
      break;

    case "dream":
      body.style.background = "#eee9fb"; // lavanta
      break;

    case "fear":
      body.style.background = "#dde3ef"; // soğuk mavi gri
      break;

    case "memory":
      body.style.background = "#f3e8db"; // sıcak nostalji
      break;

    default:
      body.style.background = "#fdfbf7"; // normal
  }
}