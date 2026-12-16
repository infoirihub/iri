// Shared behaviour across the Halal Research Web homepage and service detail pages.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

/* Header services dropdown: tap to open, tap elsewhere or Escape to close. */
document.querySelectorAll('.nav-dropdown').forEach(wrapper => {
  const button = wrapper.querySelector('.nav-dropbtn');
  if (!button) return;
  button.addEventListener('click', event => {
    event.stopPropagation();
    const isOpen = wrapper.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});
document.addEventListener('click', () => {
  document.querySelectorAll('.nav-dropdown.open').forEach(wrapper => {
    wrapper.classList.remove('open');
    wrapper.querySelector('.nav-dropbtn')?.setAttribute('aria-expanded', 'false');
  });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.nav-dropdown.open').forEach(wrapper => {
      wrapper.classList.remove('open');
      wrapper.querySelector('.nav-dropbtn')?.setAttribute('aria-expanded', 'false');
    });
  }
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

/* Simple per-programme enquiry form: programme chips, few fields, WhatsApp or Email. */
const inquiryForm = document.getElementById('inquiry-form');
const feedback = document.getElementById('form-feedback');
const PROG_LABELS = {
  quran: 'Online Quran Institute', research: 'Halal Research', methodology: 'Research Methodology',
  fatwa: 'Halal Fatwa', training: 'Halal Training', certification: 'Halal Certification',
  lab: 'Laboratory Testing', library: 'Halal Digital Library', digital: 'Digital Innovation', shariah: 'Shariah Advisory',
  general: 'General Inquiry'
};
const DEPT_MAP = {
  'Online Quran Institute': 'quran', 'Learn Quran Online': 'quran', 'Halal Research': 'research',
  'Research': 'methodology', 'Research Methodology': 'methodology', 'Halal Fatwa': 'fatwa',
  'Halal Training': 'training', 'Training': 'training', 'Certification': 'certification',
  'Halal Certification': 'certification', 'Laboratory Testing': 'lab', 'Lab Testing': 'lab',
  'Halal Digital Library': 'library', 'Digital Innovation': 'digital', 'Shariah Advisory': 'shariah', 'General Inquiry': 'general'
};
const FIELD_LABELS = {
  name: 'Name', country: 'Country', whatsapp: 'WhatsApp', email: 'Email', message: 'Message',
  language: 'Language', course: 'Course', topic: 'Topic', methodology_topic: 'I need help with',
  level: 'Level', fatwa_category: 'Question category', training: 'Training', mode: 'Mode',
  product_company: 'Product / company type', standard: 'Standard', test_type: 'Test type',
  product: 'Product', preferred_laboratory: 'Preferred laboratory', library_interest: 'Interested in',
  book_title: 'Book / title', digital_service: 'Service', business_type: 'Business type', guidance_needed: 'Guidance needed'
};
const FORM_T = {
  en: { ph: 'Write your message here', needNameWhats: 'Please write your name and WhatsApp number, then tap Send on WhatsApp.',
    needNameContact: 'Please write your name and your email or WhatsApp number, then tap Send by Email.',
    sending: 'Sending your enquiry…', ok: 'Thank you. Your enquiry has been sent successfully. We will contact you soon.',
    err: 'We could not send the form. Please use WhatsApp or email halalresearchweb@gmail.com directly.' },
  ur: { ph: 'اپنا پیغام یہاں لکھیں', needNameWhats: 'براہ کرم اپنا نام اور واٹس ایپ نمبر لکھیں، پھر واٹس ایپ پر بھیجیں دبائیں۔',
    needNameContact: 'براہ کرم اپنا نام اور ای میل یا واٹس ایپ نمبر لکھیں، پھر ای میل سے بھیجیں دبائیں۔',
    sending: 'آپ کی درخواست بھیجی جا رہی ہے…', ok: 'شکریہ۔ آپ کی درخواست کامیابی سے بھیج دی گئی ہے۔ ہم جلد رابطہ کریں گے۔',
    err: 'فارم نہیں بھیجا جا سکا۔ براہ کرم واٹس ایپ استعمال کریں یا halalresearchweb@gmail.com پر ای میل کریں۔' },
  ar: { ph: 'اكتب رسالتك هنا', needNameWhats: 'يرجى كتابة اسمك ورقم واتساب، ثم اضغط إرسال عبر واتساب.',
    needNameContact: 'يرجى كتابة اسمك وبريدك الإلكتروني أو رقم واتساب، ثم اضغط إرسال بالبريد الإلكتروني.',
    sending: 'جارٍ إرسال طلبك…', ok: 'شكراً لك. تم إرسال طلبك بنجاح. سنتواصل معك قريباً.',
    err: 'تعذّر إرسال النموذج. يرجى استخدام واتساب أو مراسلتنا على halalresearchweb@gmail.com مباشرة.' }
};
function formLang() { try { const l = localStorage.getItem('hrw-lang'); return FORM_T[l] ? l : 'en'; } catch (e) { return 'en'; } }
const PROG_T = {
  ur: { quran: 'آن لائن قرآن انسٹیٹوٹ', research: 'حلال ریسرچ', methodology: 'ریسرچ میتھڈالوجی', fatwa: 'حلال فتویٰ', training: 'حلال ٹریننگ', certification: 'حلال سرٹیفیکیشن', lab: 'لیبارٹری ٹیسٹنگ', library: 'حلال ڈیجیٹل لائبریری', digital: 'ڈیجیٹل انوویشن', shariah: 'شریعہ ایڈوائزری', general: 'عام معلومات' },
  ar: { quran: 'معهد القرآن عبر الإنترنت', research: 'أبحاث الحلال', methodology: 'منهجية البحث', fatwa: 'الفتاوى الحلال', training: 'التدريب الحلال', certification: 'شهادة الحلال', lab: 'الفحص المخبري', library: 'المكتبة الرقمية الحلال', digital: 'الابتكار الرقمي', shariah: 'الاستشارة الشرعية', general: 'استفسار عام' }
};
let currentProgramme = 'general';
function paintEnquiryHeading() {
  const h = document.getElementById('enquiry-heading');
  if (!h) return;
  const l = formLang();
  h.textContent = (PROG_T[l] && PROG_T[l][currentProgramme]) || PROG_LABELS[currentProgramme];
}
function selectProgramme(key) {
  if (!PROG_LABELS[key]) key = 'general';
  currentProgramme = key;
  document.querySelectorAll('.prog-chip').forEach(chip => {
    const active = chip.dataset.programme === key;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-prog-fields]').forEach(group => { group.hidden = group.dataset.progFields !== key; });
  const hidden = document.getElementById('programme-value');
  if (hidden) hidden.value = PROG_LABELS[key];
  const subject = document.getElementById('enquiry-subject');
  if (subject) subject.value = 'Halal Research Web enquiry: ' + PROG_LABELS[key];
  paintEnquiryHeading();
  const step2 = document.getElementById('enquiry-step2');
  if (step2) { step2.classList.remove('step-reveal'); void step2.offsetWidth; step2.classList.add('step-reveal'); }
}
window.selectEnquiryProgramme = selectProgramme;
function collectFields() {
  const out = [];
  if (!inquiryForm) return out;
  inquiryForm.querySelectorAll('input[name], select[name], textarea[name]').forEach(el => {
    if (el.type === 'hidden' || el.name.startsWith('_')) return;
    const group = el.closest('[data-prog-fields]');
    if (group && group.hidden) return;
    const value = String(el.value || '').trim();
    if (value) out.push([el.name, FIELD_LABELS[el.name] || el.name, value]);
  });
  return out;
}
function fieldValue(name) {
  const el = inquiryForm?.querySelector('[name="' + name + '"]');
  return el ? String(el.value || '').trim() : '';
}
if (inquiryForm) {
  document.querySelectorAll('.prog-chip').forEach(chip =>
    chip.addEventListener('click', () => selectProgramme(chip.dataset.programme)));
  const params = new URLSearchParams(location.search);
  const deptParam = params.get('dept');
  if (deptParam && DEPT_MAP[deptParam]) selectProgramme(DEPT_MAP[deptParam]);
  else if (params.get('lab')) selectProgramme('lab');
  else selectProgramme('general');
  const labParam = params.get('lab');
  const labSelect = document.getElementById('preferred-laboratory');
  if (labSelect && labParam) {
    const match = [...labSelect.options].find(o => o.value.toLowerCase().includes(labParam.toLowerCase()));
    if (match) labSelect.value = match.value;
  }
  document.querySelectorAll('[data-department]').forEach(link => link.addEventListener('click', () => {
    const key = DEPT_MAP[link.dataset.department];
    if (key) selectProgramme(key);
  }));
  const msgBox = document.getElementById('enquiry-message');
  function applyPlaceholder() { if (msgBox) msgBox.placeholder = FORM_T[formLang()].ph; }
  applyPlaceholder();
  const msgParam = params.get('msg');
  if (msgBox && msgParam) msgBox.value = msgParam.slice(0, 500);
  document.querySelectorAll('.lang-switch button').forEach(b =>
    b.addEventListener('click', () => setTimeout(() => { applyPlaceholder(); paintEnquiryHeading(); }, 0)));

  document.getElementById('whatsapp-send')?.addEventListener('click', () => {
    const t = FORM_T[formLang()];
    if (!fieldValue('name') || !fieldValue('whatsapp')) { if (feedback) feedback.textContent = t.needNameWhats; return; }
    const lines = ['Halal Research Web enquiry', 'Programme: ' + PROG_LABELS[currentProgramme]];
    collectFields().forEach(([, label, value]) => lines.push(label + ': ' + value));
    window.open('https://wa.me/923093873692?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  inquiryForm.addEventListener('submit', async event => {
    event.preventDefault();
    const t = FORM_T[formLang()];
    if (!fieldValue('name') || (!fieldValue('email') && !fieldValue('whatsapp'))) {
      if (feedback) feedback.textContent = t.needNameContact; return;
    }
    const btn = document.getElementById('email-send');
    if (btn) btn.disabled = true;
    if (feedback) feedback.textContent = t.sending;
    try {
      const data = new FormData();
      data.append('_subject', 'Halal Research Web enquiry: ' + PROG_LABELS[currentProgramme]);
      data.append('_captcha', 'true');
      data.append('_template', 'table');
      data.append('programme', PROG_LABELS[currentProgramme]);
      collectFields().forEach(([name, , value]) => data.append(name, value));
      const response = await fetch(inquiryForm.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok || result.success === 'false') throw new Error(result.message || 'Email submission failed');
      if (feedback) feedback.textContent = t.ok;
      inquiryForm.reset();
      selectProgramme(currentProgramme);
      applyPlaceholder();
    } catch (error) {
      if (feedback) feedback.textContent = t.err;
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

/* Search and filter the laboratory directory on the homepage only. */
(function () {
  const search = document.getElementById('lab-search');
  const city = document.getElementById('lab-city');
  const test = document.getElementById('lab-test');
  const grid = document.getElementById('lab-grid');
  if (!grid || !search || !city || !test) return;

  const cards = [...grid.querySelectorAll('.lab-card:not(.lab-card-dup)')];
  const marquee = document.getElementById('lab-marquee');
  const count = document.getElementById('lab-result-count');
  const empty = document.getElementById('lab-empty');

  function filterLabs() {
    const query = (search.value || '').trim().toLowerCase();
    const selectedCity = city.value.toLowerCase();
    const selectedTest = test.value.toLowerCase();
    let shown = 0;
    if (marquee) marquee.classList.toggle('lab-filtering', Boolean(query || selectedCity || selectedTest));

    cards.forEach(card => {
      const matchesText = !query || card.textContent.toLowerCase().includes(query);
      const matchesCity = !selectedCity || card.dataset.city === selectedCity;
      const matchesTest = !selectedTest || (card.dataset.tests || '').split(' ').includes(selectedTest);
      const visible = matchesText && matchesCity && matchesTest;
      card.hidden = !visible;
      if (visible) shown++;
    });

    if (count) count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' listed laboratories';
    if (empty) empty.hidden = shown !== 0;
  }

  [search, city, test].forEach(element => {
    element.addEventListener('input', filterLabs);
    element.addEventListener('change', filterLabs);
  });

  document.querySelectorAll('[data-lab-enquiry]').forEach(link => link.addEventListener('click', () => {
    if (window.selectEnquiryProgramme) window.selectEnquiryProgramme('lab');
  }));

  filterLabs();
})();

/* Accessible six-service hero carousel: one controller, autoplay and smooth transitions */
(function () {
  const root = document.querySelector('.hero-carousel');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const dots = Array.from(root.querySelectorAll('.hero-pagination button'));
  const previous = root.querySelector('.hero-prev');
  const next = root.querySelector('.hero-next');
  if (slides.length < 2) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 3000;
  let active = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
  let timer = null;
  let paused = false;

  function render(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle('is-active', selected);
      slide.setAttribute('aria-hidden', String(!selected));
      slide.inert = !selected;
    });
    dots.forEach((dot, i) => {
      const selected = i === active;
      dot.classList.toggle('is-active', selected);
      if (selected) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
    root.dataset.activeSlide = String(active);
  }

  function stop() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (paused || reduceMotion.matches || document.hidden) return;
    timer = window.setInterval(() => render(active + 1), interval);
  }

  function moveTo(index) {
    render(index);
    start();
  }

  previous?.addEventListener('click', () => moveTo(active - 1));
  next?.addEventListener('click', () => moveTo(active + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => moveTo(index)));

  root.addEventListener('mouseenter', () => { paused = true; stop(); });
  root.addEventListener('mouseleave', () => { paused = false; start(); });
  root.addEventListener('focusin', () => { paused = true; stop(); });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) {
      paused = false;
      start();
    }
  });
  document.addEventListener('visibilitychange', start);
  reduceMotion.addEventListener?.('change', start);

  render(active);
  start();
})();

/* Enquiry form opens from its icon card; auto-opens for preselected requests. */
(function () {
  const openBtn = document.getElementById('enquiry-open');
  const wrap = document.getElementById('enquiry-wrap');
  const closeBtn = document.getElementById('enquiry-close');
  if (!openBtn || !wrap) return;
  const section = document.getElementById('contact');
  function openForm() {
    wrap.hidden = false;
    openBtn.hidden = true;
    openBtn.setAttribute('aria-expanded', 'true');
    if (section) section.classList.add('contact-open');
  }
  function closeForm() {
    wrap.hidden = true;
    openBtn.hidden = false;
    openBtn.setAttribute('aria-expanded', 'false');
    if (section) section.classList.remove('contact-open');
  }
  window.openEnquiryForm = openForm;
  openBtn.addEventListener('click', openForm);
  if (closeBtn) closeBtn.addEventListener('click', closeForm);
  const params = new URLSearchParams(location.search);
  if (params.get('dept') || params.get('lab') || location.hash === '#contact') openForm();
  document.querySelectorAll('a[href*="#contact"], [data-department], [data-lab-enquiry]').forEach(link => {
    link.addEventListener('click', openForm);
  });
})();
