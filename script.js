// Scroll to Top Button
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Zoom-in effect when sections come into view
const zoomElements = document.querySelectorAll('.zoom-effect');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('zoom-visible');
    }
  });
}, { threshold: 0.2 });

zoomElements.forEach(el => observer.observe(el));