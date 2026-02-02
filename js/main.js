var bar=document.querySelectorAll(".sc")
window.addEventListener("scroll", function () {
  if (window.scrollY > 0) {
    for (var i = 0; i < bar.length; i++) {
      bar[i].classList.remove("text-white");
      bar[i].classList.add("text-secondary-emphasis");
    }
  } else {
    for (var i = 0; i < bar.length; i++) {
      bar[i].classList.remove("text-secondary-emphasis");
      bar[i].classList.add("text-white");
    }
  }
});