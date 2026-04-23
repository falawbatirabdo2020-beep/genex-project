const nucleusTrigger = document.getElementById("nucleusTrigger");

if (nucleusTrigger) {
  nucleusTrigger.addEventListener("click", () => {
    if (nucleusTrigger.classList.contains("zooming")) {
      return;
    }

    nucleusTrigger.classList.add("zooming");
    nucleusTrigger.disabled = true;

    window.setTimeout(() => {
      window.location.href = "chromosome.html";
    }, 900);
  });
}
