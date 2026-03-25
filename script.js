// ── Smooth Scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
  });
});

// ── Scroll Reveal ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// ── Nav active highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul li a[href^="#"]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(a => a.classList.remove('active-nav'));
      const active = document.querySelector(`nav ul li a[href="#${section.id}"]`);
      if (active) active.classList.add('active-nav');
    }
  });
});

// ── Contact Form ──
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault(); // stop redirect

    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = 'Sending…';
      btn.style.opacity = '0.7';
      btn.disabled = true;
    }

    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.innerHTML = `
          <div style="
            padding: 32px;
            border: 1px solid rgba(57,232,124,0.3);
            border-radius: 12px;
            background: rgba(57,232,124,0.06);
            text-align: center;
          ">
            <p style="font-size: 2rem; margin-bottom: 12px;">✅</p>
            <p style="color: #39e87c; font-size: 1.1rem; font-weight: 600;">Message sent!</p>
            <p style="color: #6b7280; margin-top: 8px; font-size: 0.95rem;">I'll get back to you soon.</p>
          </div>
        `;
      } else {
        if (btn) {
          btn.textContent = 'Send Message →';
          btn.style.opacity = '1';
          btn.disabled = false;
        }
        alert('Oops! Something went wrong. Please try again.');
      }
    } catch (err) {
      if (btn) {
        btn.textContent = 'Send Message →';
        btn.style.opacity = '1';
        btn.disabled = false;
      }
      alert('Network error. Please check your connection and try again.');
    }
  });
}
