const WA = '527221689084';

// English copy; Spanish is read from the HTML itself.
const EN = {
  nav_exp: 'Experiences',
  nav_book: 'Book',
  nav_ws: 'Workshops',
  hero_eyebrow: 'Daniel Fonseca · Mexico City',
  hero_title: 'Bespoke Bartending',
  hero_sub: 'Private cocktail experiences in Mexico City by Daniel Fonseca: over 10 years behind bars around the world. Bespoke menus, premium spirits and impeccable service.',
  cta_book: 'Book your date',
  cta_ws: 'Discover the workshops',
  trust1: '10+ years of experience behind the bar',
  trust2: 'A bespoke menu for every event',
  trust3: 'Serving Mexico City and the Metropolitan Area',
  intro: 'The best parties are remembered for two things: the people and the drinks. You handle the guest list. We handle everything that happens behind the bar, from a menu designed for your night to the last closing cocktail, perfectly poured.',
  about_label: 'About Daniel',
  about_title: 'Meet Daniel',
  about_p1: 'Daniel Fonseca has spent over 10 years behind the bar, from local restaurants and bars to fine dining and luxury hospitality. Along the way he learned what separates a good cocktail from an unforgettable one: balance, the right ice, real ingredients and a bartender who knows how to read the room.',
  about_p2: 'Today he brings that experience to Mexico City. Every event begins with a conversation about you, your guests and the atmosphere you want. Then Daniel designs a bespoke menu, selects the spirits and arrives ready to make your night memorable.',
  quote: '“A drink with expression.”',
  exp_label: 'Experiences',
  exp_title: 'Choose your night',
  exp_intro: 'Three ways to bring High Stakes to your event. All of them are bespoke; none come from a catalogue.',
  x1_title: 'Private Bar',
  x1_for: 'For dinners, birthdays and intimate celebrations (10 to 40 guests).',
  x1_body: 'Daniel sets up the bar, shakes and pours all night. You receive a cocktail menu designed around your taste and your food, plus a few classics done right. Your guests get a bartender who remembers their name and their drink.',
  x2_title: 'The Tasting',
  x2_for: 'For curious palates and small groups.',
  x2_body: 'A guided tasting of your favorite spirit, led by a professional. Ideal for anniversaries, corporate gifts, birthdays or any gathering.',
  x3_badge: 'Featured',
  x3_title: 'Workshops',
  x3_for: 'Specialized cocktail workshops.',
  x3_body: "You're the bartender for a day: learn to make 3 cocktails hands-on with a professional.",
  cta_ws_book: 'Book your workshop',
  extras_label: 'Extras',
  ex1: 'Cocktail pairing with your chef',
  ex2: 'Premium and collectible spirits',
  ex3: 'Custom glassware',
  ex4: 'An alcohol-free menu of equal quality',
  cta_quote: 'Request a quote',
  how_label: 'How it works',
  how_title: 'From the first message to the last toast',
  s1_t: 'Tell us about your night.',
  s1_d: 'Date, venue, number of guests and the atmosphere you want.',
  s2_t: 'Receive your bespoke menu.',
  s2_d: 'Daniel designs a cocktail list around your taste, your food and the season.',
  s3_t: 'We take care of the bar.',
  s3_d: 'Spirits, ice, tools, garnishes, setup and cleanup.',
  s4_t: 'Enjoy your party.',
  s4_d: 'You just focus on your guests.',
  faq_label: 'FAQ',
  faq_title: 'Frequently asked questions',
  q1: 'What areas do you cover?',
  a1: 'All of Mexico City and the metropolitan area. Out-of-town events in Valle de Bravo, Tepoztlán, San Miguel de Allende and more: ask about availability.',
  q2: 'Do you bring the alcohol?',
  a2: 'We can source everything, including premium and hard-to-find bottles, or work with the ones you already have. Your call.',
  q3: 'How far in advance should I book?',
  a3: 'Two to four weeks for private parties; one to three months for weddings and large events. High-season weekends fill up fast.',
  q4: 'How much does it cost?',
  a4: 'Every event is quoted based on the number of guests, the menu and the spirits. Send us your details and you will have a proposal within 24 to 48 hours.',
  q5: 'Can you make non-alcoholic drinks?',
  a5: 'Yes, and they get the same care as everything else on the menu.',
  book_label: 'Reservations',
  book_title: "Let's plan your night",
  book_text: "Tell us a little about your event and we'll get in touch with you.",
  wa_alt: 'Prefer WhatsApp? Message us at <strong>+52 722 168 9084</strong>',
  f_name: 'Name',
  f_email: 'Email',
  f_date: 'Event date',
  f_guests: 'Number of guests',
  f_loc: 'Location (neighborhood)',
  f_type: 'Event type',
  o0: 'Select',
  o4: 'Wedding',
  o5: 'Corporate',
  o6: 'Other',
  f_more: 'Anything else we should know?',
  f_err: 'Please fill in name, WhatsApp, date and number of guests.',
  f_submit: 'Send request',
  f_note: 'WhatsApp will open with your details ready to send.',
  thanks_t: 'Cheers!',
  thanks: "We've received your request. Daniel will contact you within 24 hours.",
  foot_tag: 'Private bar experiences in Mexico City',
  legal: 'Drink responsibly. Service exclusively for adults 18 and over.',
};

const nodes = document.querySelectorAll('[data-i18n]');
const ES = {};
nodes.forEach(n => { ES[n.dataset.i18n] ??= n.innerHTML; });
const langBtn = document.getElementById('lang');

function setLang(lang) {
  const dict = lang === 'en' ? EN : ES;
  nodes.forEach(n => { const t = dict[n.dataset.i18n]; if (t) n.innerHTML = t; });
  document.documentElement.lang = lang;
  langBtn.textContent = lang === 'en' ? 'ES' : 'EN';
  localStorage.setItem('lang', lang);
}
langBtn.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'es' : 'en'));
const saved = localStorage.getItem('lang');
if (saved === 'en') setLang('en');

// Header gets a solid background once you scroll past the top
const header = document.getElementById('top');
const onScroll = () => header.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Parallax for the photo mosaic
const mosaic = document.querySelector('.mosaic');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { mosaic.style.setProperty('--y', Math.min(scrollY, innerHeight * 1.2)); ticking = false; });
  }, { passive: true });
}

// Fade-in on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// "Reserva tu workshop" preselects the event type in the form
document.querySelectorAll('[data-tipo]').forEach(a => a.addEventListener('click', () => { form.elements.tipo.value = a.dataset.tipo; }));

// Booking form: no backend, sends the request to Dan's WhatsApp pre-filled.
// shortcut: no email/database copy of requests; add Formspree or a Vercel function if Dan wants one.
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const err = document.getElementById('err');
  if (!form.checkValidity()) { err.hidden = false; form.querySelector(':invalid').focus(); return; }
  err.hidden = true;

  const en = document.documentElement.lang === 'en';
  const lines = [...form.elements]
    .filter(el => el.name && el.value.trim())
    .map(el => {
      const label = el.closest('label').querySelector('span').textContent;
      const value = el.tagName === 'SELECT' ? el.selectedOptions[0].textContent : el.value.trim();
      return `*${label}:* ${value}`;
    });
  const msg = (en ? 'Hi Daniel! I would like to book High Stakes for my event.\n\n' : '¡Hola Daniel! Me gustaría reservar High Stakes para mi evento.\n\n') + lines.join('\n');

  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank');
  form.hidden = true;
  document.getElementById('thanks').hidden = false;
});
