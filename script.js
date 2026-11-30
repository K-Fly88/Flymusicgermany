// Scroll-Reveal: Elemente erscheinen einzeln, sobald sie in den sichtbaren Bereich kommen.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Kontaktformular: bis eine echte Empfängeradresse bzw. ein Formularanbieter hinterlegt ist,
// wird die Anfrage über das lokale E-Mail-Programm vorbereitet.
const CONTACT_EMAIL = 'BITTE-E-MAIL-ADRESSE-EINTRAGEN';
document.getElementById('contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get('subject') || 'Anfrage über FLYMUSIC BOOKING');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nE-Mail: ${data.get('email')}\n\n${data.get('message')}`
  );
  if (CONTACT_EMAIL === 'BITTE-E-MAIL-ADRESSE-EINTRAGEN') {
    alert('Bitte hinterlege zuerst eure geschäftliche E-Mail-Adresse in script.js.');
    return;
  }
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
