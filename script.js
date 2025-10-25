document.addEventListener("DOMContentLoaded", function() {
  console.log("JS is running and DOM fully loaded 🌸");

  // Fade-in animation for sections
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        console.log("Made visible:", entry.target.id);
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));

  // Button actions
  document.getElementById("downloadCV").addEventListener("click", function() {
    window.open("Yazmin_Farzana_CV.pdf", "_blank");
  });

  document.getElementById("emailMe").addEventListener("click", function() {
    window.location.href = "mailto:wan_24003284@utp.edu.my";
  });
});
