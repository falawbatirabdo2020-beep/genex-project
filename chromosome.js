const chromosomeTrigger = document.getElementById("chromosomeTrigger");

if (chromosomeTrigger) {
  chromosomeTrigger.addEventListener("click", () => {
    if (chromosomeTrigger.classList.contains("zooming")) {
      return;
    }

    chromosomeTrigger.classList.add("zooming");
    chromosomeTrigger.disabled = true;

    window.setTimeout(() => {
      window.location.href = "dna.html";
    }, 900);
  });
}
