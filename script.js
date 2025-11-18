// Small interactive JS: scroll reveal, smooth scroll, contact form faux-submission

document.addEventListener('DOMContentLoaded', function () {
  // set current year
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1 && document.querySelector(targetId)) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth', block: 'start' });
        // collapse navbar on mobile
        const bsCollapse = bootstrap.Collapse;
        const nav = document.querySelector('.navbar-collapse');
        if (nav && nav.classList.contains('show')) {
          new bsCollapse(nav).toggle();
        }
      }
    });
  });

  // Intersection Observer for reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  const observerOptions = { threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // optional: unobserve to improve performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  revealEls.forEach(el => revealObserver.observe(el));

  // Contact form faux submit (no backend) — shows success message
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  const resetBtn = document.getElementById('resetBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim() || 'there';
    // show success
    alertBox.className = 'alert alert-success mt-2';
    alertBox.textContent = `Thanks, ${name}! Your message was received (demo). I'll get back to you soon.`;
    alertBox.classList.remove('d-none');
    form.reset();
  });

  resetBtn.addEventListener('click', function () {
    form.reset();
    alertBox.className = 'alert d-none';
    alertBox.textContent = '';
  });

  // tiny accessibility improvement: focus visible when tabbing
  document.body.addEventListener('keyup', function(e){
    if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });

}); // DOMContentLoaded


// DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change icon dynamically
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.innerHTML = `<i class="bi bi-sun-fill"></i>`;
  } else {
    themeToggle.innerHTML = `<i class="bi bi-moon-fill"></i>`;
  }
});
