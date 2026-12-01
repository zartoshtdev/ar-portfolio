/**
 * AR Unified External Navigation V10
 *
 * One manager.
 * One overlay.
 * One navigation lifecycle.
 *
 * Independent of React route state,
 * social data and the game engine.
 */

type NavigationState =
  | 'idle'
  | 'transition'
  | 'navigating';

const LOGO_URL = '/assets/ar-logo-original.jpg';
const TRANSITION_DURATION = 850;
const SAFETY_TIMEOUT = 10000;

const preloadedLogo = new Image();
preloadedLogo.src = LOGO_URL;

let state: NavigationState = 'idle';

let overlay: HTMLDialogElement | null = null;
let transitionTimer: number | undefined;
let safetyTimer: number | undefined;
let previousFocus: HTMLElement | null = null;

function clearNavigation(restoreFocus = false) {
  window.clearTimeout(transitionTimer);
  window.clearTimeout(safetyTimer);

  transitionTimer = undefined;
  safetyTimer = undefined;

  if (overlay?.open) {
    overlay.close();
  }

  overlay?.remove();
  overlay = null;

  state = 'idle';

  if (restoreFocus && previousFocus?.isConnected) {
    previousFocus.focus({preventScroll: true});
  }

  previousFocus = null;
}

function createLoader(destination: URL) {
  const fa = document.documentElement.lang === 'fa';

  const dialog = document.createElement('dialog');

  dialog.className = 'ar-nav-loader';
  dialog.setAttribute(
    'aria-label',
    fa ? 'انتقال به سایت مقصد' : 'External navigation'
  );

  const panel = document.createElement('div');
  panel.className = 'ar-nav-panel';

  const emblem = document.createElement('div');
  emblem.className = 'ar-nav-emblem';

  const ring = document.createElement('span');
  ring.className = 'ar-nav-ring';
  ring.setAttribute('aria-hidden', 'true');

  const orbit = document.createElement('span');
  orbit.className = 'ar-nav-orbit';
  orbit.setAttribute('aria-hidden', 'true');

  const logo = document.createElement('img');

  logo.src = LOGO_URL;
  logo.alt = 'AR';
  logo.className = 'ar-nav-logo';
  logo.draggable = false;

  logo.addEventListener('error', () => {
    const fallback = document.createElement('span');
    fallback.className = 'ar-nav-logo-fallback';
    fallback.textContent = 'AR';
    logo.replaceWith(fallback);
  }, {once: true});

  const status = document.createElement('div');
  status.className = 'ar-nav-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  const title = document.createElement('strong');
  title.className = 'ar-nav-title';

  title.textContent = fa
    ? 'در حال انتقال به مقصد'
    : 'Opening destination';

  const domain = document.createElement('span');
  domain.className = 'ar-nav-domain';
  domain.dir = 'ltr';
  domain.textContent = destination.hostname;

  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'ar-nav-cancel';

  cancel.textContent = fa ? 'لغو' : 'Cancel';

  cancel.addEventListener('click', () => {
    if (state === 'transition') {
      clearNavigation(true);
    }
  });

  dialog.addEventListener('cancel', event => {
    event.preventDefault();

    if (state === 'transition') {
      clearNavigation(true);
    }
  });

  emblem.append(ring, orbit, logo);
  status.append(title, domain);
  panel.append(emblem, status, cancel);

  dialog.append(panel);
  document.body.append(dialog);

  overlay = dialog;

  try {
    dialog.showModal();
  } catch {
    clearNavigation(true);
    return null;
  }

  return cancel;
}

function getDestination(
  anchor: HTMLAnchorElement
): URL | null {

  if (
    anchor.hasAttribute('download') ||
    anchor.hasAttribute('data-no-external-loader') ||
    anchor.closest('.bardia-shot') ||
    anchor.closest('.ar-image-lightbox')
  ) {
    return null;
  }

  try {
    const url = new URL(
      anchor.href,
      window.location.href
    );

    if (
      url.protocol !== 'https:' &&
      url.protocol !== 'http:'
    ) {
      return null;
    }

    if (url.origin === window.location.origin) {
      return null;
    }

    return url;

  } catch {
    return null;
  }
}

function handleClick(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  if (!(event.target instanceof Element)) {
    return;
  }

  const anchor =
    event.target.closest<HTMLAnchorElement>('a[href]');

  if (!anchor) return;

  // Preserve native email and telephone behavior.
  if (
    anchor.protocol === 'mailto:' ||
    anchor.protocol === 'tel:'
  ) {
    anchor.removeAttribute('target');
    return;
  }

  const destination = getDestination(anchor);

  if (!destination) return;

  event.preventDefault();

  if (state !== 'idle') return;

  previousFocus = anchor;
  state = 'transition';

  const cancel = createLoader(destination);

  if (!cancel) {
    window.location.assign(destination.href);
    return;
  }

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // Let the overlay paint before navigation begins.
  transitionTimer = window.setTimeout(() => {
    transitionTimer = undefined;

    if (state !== 'transition') return;

    state = 'navigating';

    cancel.disabled = true;

    safetyTimer = window.setTimeout(() => {
      clearNavigation(true);
    }, SAFETY_TIMEOUT);

    try {
      window.location.assign(destination.href);
    } catch {
      clearNavigation(true);
    }

  }, reducedMotion ? 100 : TRANSITION_DURATION);
}

function handlePageShow() {
  clearNavigation();
}

function handlePageHide() {
  clearNavigation();
}

// Capture all ordinary external anchor clicks before
// individual page-level handlers can compete with them.

document.addEventListener('click', handleClick, true);

window.addEventListener('pageshow', handlePageShow);
window.addEventListener('pagehide', handlePageHide);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {

    document.removeEventListener(
      'click',
      handleClick,
      true
    );

    window.removeEventListener(
      'pageshow',
      handlePageShow
    );

    window.removeEventListener(
      'pagehide',
      handlePageHide
    );

    clearNavigation();
  });
}