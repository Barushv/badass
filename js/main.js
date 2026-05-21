'use strict';

/* =============================================
   SCHEDULE DATA
   ============================================= */
const SCHEDULE = {
  lun: [
    { time: '06:00', name: 'Funcional AM', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '07:30', name: 'CrossFit WOD', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '09:00', name: 'Hyrox Prep', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '07:00', name: 'Funcional Mañana', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '08:30', name: 'CrossFit WOD', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '17:00', name: 'Funcional Tarde', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '18:30', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '20:00', name: 'Hyrox Night', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '18:00', name: 'Funcional Tarde', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '19:30', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
  ],
  mar: [
    { time: '06:00', name: 'CrossFit AM', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '07:30', name: 'Funcional WOD', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '09:00', name: 'Hyrox Intervals', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '07:00', name: 'CrossFit Mañana', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '08:30', name: 'Funcional Core', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '17:00', name: 'CrossFit Tarde', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '18:30', name: 'Hyrox Prep', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '20:00', name: 'Funcional Night', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '18:00', name: 'CrossFit Tarde', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '19:30', name: 'Funcional Night', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
  ],
  mie: [
    { time: '06:00', name: 'Hyrox AM', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '07:30', name: 'CrossFit WOD', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '09:00', name: 'Funcional Total', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '07:00', name: 'Funcional Mañana', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '08:30', name: 'CrossFit WOD', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '17:00', name: 'Hyrox Tarde', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '18:30', name: 'Funcional Tarde', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '20:00', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '18:00', name: 'Hyrox Backyard', discipline: 'hyrox', sucursal: 'backyard', coach: 'Luis P.' },
    { time: '19:30', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
  ],
  jue: [
    { time: '06:00', name: 'Funcional AM', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '07:30', name: 'Hyrox Challenge', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '09:00', name: 'CrossFit WOD', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '07:00', name: 'CrossFit Mañana', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '08:30', name: 'Funcional AM', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '17:00', name: 'Funcional Tarde', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '18:30', name: 'CrossFit Tarde', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '20:00', name: 'Hyrox Night', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '18:00', name: 'Funcional Tarde', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '19:30', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
  ],
  vie: [
    { time: '06:00', name: 'CrossFit AM', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '07:30', name: 'Funcional Power', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '09:00', name: 'Hyrox Race Prep', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '07:00', name: 'Funcional Mañana', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '08:30', name: 'CrossFit AM', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '17:00', name: 'CrossFit Tarde', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '18:30', name: 'Hyrox Tarde', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '20:00', name: 'Funcional Night', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '18:00', name: 'CrossFit Night', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '19:30', name: 'Funcional Night', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
  ],
  sab: [
    { time: '08:00', name: 'Funcional AM', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '09:30', name: 'CrossFit Saturday', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '11:00', name: 'Hyrox Weekend', discipline: 'hyrox', sucursal: 'athletic', coach: 'Luis P.' },
    { time: '13:00', name: 'Funcional Midday', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '08:30', name: 'CrossFit Backyard', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
    { time: '10:00', name: 'Funcional Backyard', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '11:30', name: 'Hyrox Backyard', discipline: 'hyrox', sucursal: 'backyard', coach: 'Luis P.' },
  ],
  dom: [
    { time: '09:00', name: 'CrossFit Sunday', discipline: 'crossfit', sucursal: 'athletic', coach: 'Ana R.' },
    { time: '10:30', name: 'Funcional Weekend', discipline: 'funcional', sucursal: 'athletic', coach: 'Carlos M.' },
    { time: '09:30', name: 'Funcional Backyard', discipline: 'funcional', sucursal: 'backyard', coach: 'María G.' },
    { time: '11:00', name: 'CrossFit Backyard', discipline: 'crossfit', sucursal: 'backyard', coach: 'Pedro A.' },
  ],
};

/* =============================================
   STATE
   ============================================= */
let activeDay = 'lun';
let activeSucursal = 'all';
let activeDiscipline = 'all';

/* =============================================
   NAVBAR
   ============================================= */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav__link');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

navMenu.querySelectorAll('.nav__link, .nav__cta').forEach(el => {
  el.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 60);
}, { passive: true });

/* =============================================
   ACTIVE NAV ON SCROLL
   ============================================= */
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.3, rootMargin: '-60px 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* =============================================
   SCHEDULE
   ============================================= */
function renderSchedule() {
  const grid = document.getElementById('scheduleGrid');
  if (!grid) return;

  const items = (SCHEDULE[activeDay] || []).filter(item => {
    const matchSuc = activeSucursal === 'all' || item.sucursal === activeSucursal;
    const matchDis = activeDiscipline === 'all' || item.discipline === activeDiscipline;
    return matchSuc && matchDis;
  });

  items.sort((a, b) => a.time.localeCompare(b.time));

  if (items.length === 0) {
    grid.innerHTML = '<div class="schedule-empty">No hay clases con los filtros seleccionados.</div>';
    return;
  }

  const locationLabel = { athletic: 'ATHLETIC', backyard: 'BACKYARD' };

  grid.innerHTML = items.map(item => `
    <div class="schedule-item">
      <div class="schedule-item__bar schedule-item__bar--${item.discipline}"></div>
      <div class="schedule-item__time">${escapeHtml(item.time)}</div>
      <div class="schedule-item__info">
        <div class="schedule-item__name">${escapeHtml(item.name)}</div>
        <div class="schedule-item__meta">Coach: ${escapeHtml(item.coach)}</div>
      </div>
      <div class="schedule-item__loc">${escapeHtml(locationLabel[item.sucursal] || item.sucursal)}</div>
    </div>
  `).join('');
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(String(str)));
  return d.innerHTML;
}

document.querySelectorAll('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(t => {
      t.classList.remove('day-tab--active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('day-tab--active');
    tab.setAttribute('aria-selected', 'true');
    activeDay = tab.dataset.day;
    renderSchedule();
  });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.filterType;
    document.querySelectorAll(`.filter-btn[data-filter-type="${type}"]`).forEach(b => {
      b.classList.remove('filter-btn--active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('filter-btn--active');
    btn.setAttribute('aria-pressed', 'true');
    if (type === 'sucursal') activeSucursal = btn.dataset.filterValue;
    if (type === 'discipline') activeDiscipline = btn.dataset.filterValue;
    renderSchedule();
  });
});

renderSchedule();

/* =============================================
   FORM VALIDATION
   ============================================= */
const form = document.getElementById('ctaForm');
const formSuccess = document.getElementById('formSuccess');

function validateField(input, errorId) {
  const error = document.getElementById(errorId);
  let msg = '';

  if (input.required && !input.value.trim()) {
    msg = 'Este campo es obligatorio.';
  } else if (input.minLength > 0 && input.value.trim().length < input.minLength) {
    msg = `Mínimo ${input.minLength} caracteres.`;
  } else if (input.type === 'tel' && input.value.trim()) {
    const digits = input.value.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      msg = 'Ingresa un número válido (10-15 dígitos).';
    }
  } else if (input.tagName === 'SELECT' && !input.value) {
    msg = 'Por favor selecciona una opción.';
  }

  if (error) error.textContent = msg;
  input.classList.toggle('is-invalid', !!msg);
  return !msg;
}

if (form) {
  const fields = [
    { input: document.getElementById('f-name'),       error: 'err-name' },
    { input: document.getElementById('f-phone'),      error: 'err-phone' },
    { input: document.getElementById('f-sucursal'),   error: 'err-sucursal' },
    { input: document.getElementById('f-discipline'), error: 'err-discipline' },
  ];

  fields.forEach(({ input, error }) => {
    if (input) input.addEventListener('blur', () => validateField(input, error));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const allValid = fields.every(({ input, error }) =>
      input ? validateField(input, error) : true
    );

    if (!allValid) return;

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'ENVIANDO...';

    setTimeout(() => {
      form.reset();
      fields.forEach(({ input }) => {
        if (input) input.classList.remove('is-invalid');
      });
      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      submitBtn.disabled = false;
      submitBtn.textContent = 'QUIERO MI CLASE GRATIS';
    }, 800);
  });
}

/* =============================================
   SCROLL REVEAL
   ============================================= */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.discipline-card, .plan-card, .location-card, .schedule-item, .cta-form, .insta-post, .footer__col'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
