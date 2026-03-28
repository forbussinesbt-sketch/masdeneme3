// intro kontrolü
const intro = document.getElementById("intro");
const closeBtn = document.getElementById("closeBtn");

if (localStorage.getItem("introDisabled") === "true") {
  intro.style.display = "none";
}

intro.addEventListener("click", function(e) {
  if (e.target === intro) {
    intro.style.display = "none";
  }
});

closeBtn.addEventListener("click", function(e) {
  e.stopPropagation();
  localStorage.setItem("introDisabled", "true");
  intro.style.display = "none";
});

// yönlendirme
function goToStory(id) {
  window.location.href = `story.html?id=${id}`;
}