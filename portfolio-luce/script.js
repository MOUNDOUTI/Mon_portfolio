// Reveal sheets on scroll
const frames = document.querySelectorAll('.sheet__frame');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

frames.forEach((frame) => observer.observe(frame));

// Mobile burger menu (simple toggle of a full-screen nav)
const burger = document.getElementById('burger');
if (burger) {
  burger.addEventListener('click', () => {
    let menu = document.querySelector('.mobile-menu');
    if (menu) {
      menu.remove();
      return;
    }
    menu = document.createElement('div');
    menu.className = 'mobile-menu';
    menu.innerHTML = `
      <a href="#profil">Profil</a>
      <a href="#competences">Compétences</a>
      <a href="#experiences">Expériences</a>
      <a href="#projets">Projets</a>
      <a href="#formation">Formation</a>
      <a href="#contact">Contact</a>
    `;
    Object.assign(menu.style, {
      position: 'fixed', inset: '0', top: '58px', zIndex: '49',
      background: '#0E1A2B', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '28px'
    });
    menu.querySelectorAll('a').forEach((a) => {
      Object.assign(a.style, {
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '18px', letterSpacing: '0.04em',
        color: '#F1ECDD', textTransform: 'uppercase'
      });
      a.addEventListener('click', () => menu.remove());
    });
    document.body.appendChild(menu);
  });
}
