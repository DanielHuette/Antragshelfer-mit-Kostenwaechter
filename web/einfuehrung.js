import { direction, text } from './sprache.js';

const SEEN_KEY = 'antragshelfer-einfuehrung';
const STEPS = [
  { key: 'tour_sprache', target: () => document.querySelector('.mm .sprachwahl') },
  { key: 'tour_fragen', target: () => document.querySelector('.schalter a[data-modus="1"]') },
  { key: 'tour_antrag', target: () => document.querySelector('.schalter a[data-modus="2"]') },
  { key: 'tour_menue', target: menuTarget },
];
const GAP = 14;
const COLOUR_KEY = 'antragshelfer-farbe';
const DEFAULT_COLOUR = 'stein';

function menuTarget() {
  const button = document.querySelector('.mm-knopf');
  return button && button.offsetParent ? button : document.querySelector('.mm-liste');
}

function seen() {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    return;
  }
}

function element(tag, className, content = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = content;
  return node;
}

function startTour() {
  let index = 0;
  const layer = element('div', 'tour');
  const spot = element('div', 'tour-licht');
  const box = element('div', 'tour-blase');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-live', 'polite');
  layer.append(spot, box);
  document.body.append(layer);

  function close() {
    markSeen();
    window.removeEventListener('resize', place);
    window.removeEventListener('pagelanguage', render);
    document.removeEventListener('keydown', onKey);
    layer.remove();
  }

  function place() {
    const target = STEPS[index].target();
    if (!target) return;
    const rect = target.getBoundingClientRect();
    Object.assign(spot.style, {
      left: `${rect.left - 8}px`,
      top: `${rect.top - 8}px`,
      width: `${rect.width + 16}px`,
      height: `${rect.height + 16}px`,
    });
    const width = Math.min(340, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12));
    box.style.width = `${width}px`;
    box.style.left = `${left}px`;
    box.style.top = `${rect.bottom + GAP + 8}px`;
  }

  function render() {
    box.dir = direction();
    const last = index === STEPS.length - 1;
    const message = element('p', 'tour-text', text(STEPS[index].key));
    const count = element('span', 'tour-zahl', `${index + 1} ${text('tour_von')} ${STEPS.length}`);
    const skip = element('button', 'knopf', text('tour_ueberspringen'));
    const next = element('button', 'knopf haupt', text(last ? 'tour_fertig' : 'tour_weiter'));
    skip.type = 'button';
    next.type = 'button';
    skip.hidden = last;
    skip.addEventListener('click', close);
    next.addEventListener('click', () => {
      if (last) {
        close();
        return;
      }
      index += 1;
      render();
    });
    const actions = element('div', 'tour-knoepfe');
    actions.append(count, skip, next);
    box.replaceChildren(message, actions);
    place();
    next.focus();
  }

  function onKey(event) {
    if (event.key === 'Escape') close();
  }

  window.addEventListener('resize', place);
  window.addEventListener('pagelanguage', render);
  document.addEventListener('keydown', onKey);
  window.scrollTo({ top: 0 });
  render();
}

const ANDROID_APP = 'https://apps.repocity.io/downloads/Antragshelfer-Android.apk';

function setUpInstall() {
  const offers = [...document.querySelectorAll('[data-installieren]')];
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let prompt = null;
  if (standalone) {
    offers.forEach((node) => { node.hidden = true; });
    return;
  }
  if (/android/i.test(navigator.userAgent)) {
    offers.forEach((node) => {
      const link = node.tagName === 'A' ? node : node.querySelector('a');
      if (link) link.href = ANDROID_APP;
    });
    return;
  }
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    prompt = event;
  });
  window.addEventListener('appinstalled', () => offers.forEach((node) => { node.hidden = true; }));
  offers.forEach((node) => node.addEventListener('click', async (event) => {
    event.preventDefault();
    if (!prompt) {
      showHint(apple ? 'app_ios' : 'app_hinweis');
      return;
    }
    prompt.prompt();
    await prompt.userChoice;
    prompt = null;
  }));
}

function showHint(key) {
  const layer = element('div', 'tour');
  const box = element('div', 'tour-blase tour-mitte');
  const ok = element('button', 'knopf haupt', text('app_ok'));
  ok.type = 'button';
  ok.addEventListener('click', () => layer.remove());
  const actions = element('div', 'tour-knoepfe');
  actions.append(ok);
  box.dir = direction();
  box.append(element('p', 'tour-text', text(key)), actions);
  layer.append(box);
  document.body.append(layer);
  ok.focus();
}

function rememberColour(name) {
  try {
    localStorage.setItem(COLOUR_KEY, name);
  } catch {
    return;
  }
}

function setUpColours() {
  const root = document.documentElement;
  const toggle = document.querySelector('.farbwahl-knopf');
  const list = document.getElementById('farbliste');
  const choices = [...list.querySelectorAll('[data-farbe]')];
  const themeColour = document.querySelector('meta[name="theme-color"]');
  function mark() {
    const current = root.dataset.farbe || DEFAULT_COLOUR;
    choices.forEach((choice) => choice.setAttribute('aria-pressed', String(choice.dataset.farbe === current)));
    themeColour.content = getComputedStyle(root).getPropertyValue('--menue').trim();
  }
  function open(state) {
    list.hidden = !state;
    toggle.setAttribute('aria-expanded', String(state));
  }
  toggle.addEventListener('click', () => open(list.hidden));
  choices.forEach((choice) => choice.addEventListener('click', () => {
    root.dataset.farbe = choice.dataset.farbe;
    rememberColour(choice.dataset.farbe);
    mark();
    open(false);
  }));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.farbwahl')) open(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') open(false);
  });
  mark();
}

document.querySelectorAll('[data-einfuehrung]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  startTour();
}));
setUpInstall();
setUpColours();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
if (!seen()) window.addEventListener('load', () => setTimeout(startTour, 900), { once: true });
