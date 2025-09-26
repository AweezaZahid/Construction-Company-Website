document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".projects-section .nav-link");
  const sections = document.querySelectorAll(".projects-section .project-caption");

  function showSection(id) {
    sections.forEach(section => {
      section.classList.remove("active");
    });
    const target = document.querySelector(id);
    if (target) target.classList.add("active");
  }

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href"); // e.g. "#interior"
      showSection(targetId);

      // Update active class on nav
      navLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Default: Show All
  showSection("#show-all");
});
