// Shared orbit state, animation, readouts, visibility tracking, and geometry helpers.
const sliderWrap = document.getElementById('eccSliderWrap');
const slider = document.getElementById('eccSlider');
const eccValueText = document.getElementById('eccValue');
const orbitTypeLabel = document.getElementById('orbitTypeLabel');
const toggleMoveBtn = document.getElementById('toggleMoveBtn');
const moveIcon = document.getElementById('moveIcon');
const speedBoxEl = document.getElementById('speedBox');
const accelBoxEl = document.getElementById('accelBox');
const radiusBoxEl = document.getElementById('radiusBox');
const periodBoxEl = document.getElementById('periodBox');
const speedValueEl = document.getElementById('speedValue');
const accelValueEl = document.getElementById('accelValue');
const speedBarFillEl = document.getElementById('speedBarFill');
const accelBarFillEl = document.getElementById('accelBarFill');
const radiusLengthValueEl = document.getElementById('radiusLengthValue');
const periodValueEl = document.getElementById('periodValue');
const semiMajorValueEl = document.getElementById('semiMajorValue');
const wedgeConstantValueEl = document.getElementById('wedgeConstantValue');
const stageEl = document.getElementById('stage');
const orbitSvgEl = document.getElementById('orbitSvg');
const openOrbitPathEl = document.getElementById('openOrbitPath');
const sunImgEl = document.getElementById('sunImg');

const sharedState = {
  eccentricity: parseFloat(slider.value),
  startAngle: -Math.PI / 4,
  planetAngle: -Math.PI / 4,
  openTheta: -1.1,
  baseSpeed: 0.015,
  isMoving: true,
  currentSpeed: 0,
  prevSpeed: 0,
  currentAccel: 0,
  radiusUnits: 0,
  kinematicsVisible: false,
  radiusVisible: false,
  periodVisible: false
};

const EQUAL_AREA_BASE_SPEED = 0.9;

// Tracks which boxes currently request a feature so closing one box does not hide a feature another box needs.
const activeFeatureSources = new Map();
const syncListeners = [];

function getEccentricity() {
  return sharedState.eccentricity;
}

function showEccSlider() {
  sliderWrap.classList.add('active');
}

function onOrbitUpdate(fn) {
  syncListeners.push(fn);
}

function notifyOrbitUpdate(dt = 0) {
  syncListeners.forEach((fn) => fn(dt));
}

function placeItem(el, x, y) {
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
}

function setElementsActive(elements, active) {
  elements.forEach((el) => {
    if (!el) return;
    el.classList.toggle('active', active);
  });
}

// Register or unregister a feature under a unique source key, like 'orbit-base-law1'.
function setFeatureSource(sourceKey, enabled, elements = []) {
  let owners = activeFeatureSources.get(sourceKey);
  if (!owners) {
    owners = new Set();
    activeFeatureSources.set(sourceKey, owners);
  }

  if (enabled) {
    owners.add('on');
  } else {
    owners.delete('on');
  }

  setElementsActive(elements, owners.size > 0);
}

function isOrbitBaseActive() {
  const l1 = activeFeatureSources.get('orbit-base-law1');
  const l2 = activeFeatureSources.get('orbit-base-law2');
  const l3 = activeFeatureSources.get('orbit-base-law3');
  return Boolean((l1 && l1.size) || (l2 && l2.size) || (l3 && l3.size));
}

function isKinematicsActive() {
  const l1 = activeFeatureSources.get('kinematics-law1');
  const l2 = activeFeatureSources.get('kinematics-law2');
  return Boolean((l1 && l1.size) || (l2 && l2.size));
}

function syncSvgVisibility() {
  const isOpen = getEccentricity() >= 1;
  openOrbitPathEl.classList.toggle('active', isOrbitBaseActive() && isOpen);
  const anySvgActive = Boolean(orbitSvgEl.querySelector('.svg-layer.active'));
  orbitSvgEl.classList.toggle('active', anySvgActive);
}

function getOpenOrbitLimit(e) {
  if (e > 1) {
    return Math.max(0.4, Math.acos(-1 / e) - 0.18);
  }
  return 1.65;
}

function buildOpenOrbitPathD(sunX, sunY, p, e, limit) {
  let d = '';
  for (let i = 0; i <= 140; i++) {
    const t = -limit + (2 * limit * i) / 140;
    const r = p / (1 + e * Math.cos(t));
    const x = sunX - r * Math.cos(t);
    const y = sunY + r * Math.sin(t);
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function computeOrbitGeometry() {
  const e = sharedState.eccentricity;
  const w = stageEl.clientWidth;
  const h = stageEl.clientHeight;
  const cx = w / 2;
  const cy = h / 2;

  // ~3/5 of the 2/3 left stage => ~0.30 * w semi-major radius (~0.60 * w across)
  const maxDim = Math.min(w, h);
  const strokeScale = 48 / 50;
  const baseA = Math.min(w * 0.30, maxDim * 0.34);
  const unitPx = baseA * strokeScale;

  if (e < 1) {
    const a = baseA;
    const b = a * Math.sqrt(1 - e * e);
    const orbitA = a * strokeScale;
    const orbitB = b * strokeScale;
    const orbitC = orbitA * e;
    const sunX = cx - orbitC;
    const sunY = cy;
    const theta = sharedState.planetAngle;
    const p = orbitA * (1 - e * e);
    const radius = p / (1 + e * Math.cos(theta));
    const px = sunX - radius * Math.cos(theta);
    const py = sunY + radius * Math.sin(theta);
    const radiusPx = Math.hypot(px - sunX, py - sunY);
    const radiusUnits = radiusPx / unitPx;
    const semiMajorAU = orbitA / unitPx;
    const periodYears = Math.pow(semiMajorAU, 1.5);

    return {
      isClosed: true,
      e,
      w,
      h,
      cx,
      cy,
      a,
      b,
      orbitA,
      orbitB,
      orbitC,
      unitPx,
      sunX,
      sunY,
      px,
      py,
      radiusPx,
      radiusUnits,
      semiMajorAU,
      periodYears
    };
  }

  const sunX = cx - Math.min(w * 0.14, maxDim * 0.14);
  const sunY = cy;
  const p = Math.min(w * 0.22, maxDim * 0.24);
  const limit = getOpenOrbitLimit(e);
  const theta = Math.max(-limit, Math.min(limit, sharedState.openTheta));
  const rPlanet = p / (1 + e * Math.cos(theta));
  const px = sunX - rPlanet * Math.cos(theta);
  const py = sunY + rPlanet * Math.sin(theta);
  const radiusPx = Math.hypot(px - sunX, py - sunY);
  const radiusUnits = radiusPx / unitPx;

  return {
    isClosed: false,
    e,
    w,
    h,
    cx,
    cy,
    p,
    limit,
    unitPx,
    sunX,
    sunY,
    px,
    py,
    radiusPx,
    radiusUnits,
    semiMajorAU: null,
    periodYears: null
  };
}

function renderOrbitReadouts(speedVal, accelVal, radiusUnits, semiMajorAU, periodYears) {
  sharedState.currentSpeed = speedVal;
  sharedState.currentAccel = accelVal;
  sharedState.radiusUnits = radiusUnits;

  if (!sharedState.kinematicsVisible) {
    speedValueEl.textContent = '—';
    accelValueEl.textContent = '—';
    speedBarFillEl.style.width = '0%';
    accelBarFillEl.style.width = '0%';
  } else {
    speedValueEl.textContent = speedVal.toFixed(3);
    const speedPct = Math.max(6, Math.min(100, (speedVal / 0.05) * 100));
    speedBarFillEl.style.width = `${speedPct}%`;

    const sign = accelVal >= 0 ? '+' : '';
    accelValueEl.textContent = `${sign}${accelVal.toFixed(3)}`;

    const maxAccel = 0.015;
    const norm = Math.max(-1, Math.min(1, accelVal / maxAccel));
    const widthPct = Math.abs(norm) * 50;
    accelBarFillEl.style.width = `${widthPct}%`;
    if (norm >= 0) {
      accelBarFillEl.style.left = '50%';
      accelBarFillEl.style.backgroundColor = '#4ade80';
    } else {
      accelBarFillEl.style.left = `${50 - widthPct}%`;
      accelBarFillEl.style.backgroundColor = '#f87171';
    }
  }

  if (!sharedState.radiusVisible) {
    radiusLengthValueEl.textContent = '—';
  } else {
    radiusLengthValueEl.textContent = `${radiusUnits.toFixed(2)} u`;
  }

  if (!sharedState.periodVisible) {
    periodValueEl.textContent = '—';
    semiMajorValueEl.textContent = '—';
  } else if (periodYears === null || semiMajorAU === null) {
    periodValueEl.textContent = window.keplerLanguage.t('escape');
    semiMajorValueEl.textContent = window.keplerLanguage.t('openPath');
  } else {
    periodValueEl.textContent = `${periodYears.toFixed(2)} yr`;
    semiMajorValueEl.textContent = `${semiMajorAU.toFixed(2)} AU`;
  }
}

function setKinematicsVisible(visible) {
  sharedState.kinematicsVisible = visible;
  speedBoxEl.classList.toggle('active', visible);
  accelBoxEl.classList.toggle('active', visible);
}

function setRadiusReadoutVisible(visible) {
  sharedState.radiusVisible = visible;
  radiusBoxEl.classList.toggle('active', visible);
}

function setPeriodReadoutVisible(visible) {
  sharedState.periodVisible = visible;
  periodBoxEl.classList.toggle('active', visible);
}

function setAreaRateReadout(areaUnits) {
  wedgeConstantValueEl.textContent = areaUnits === null
    ? '—'
    : `${areaUnits.toFixed(2)} u²/s`;
}

function resetSharedPlanet() {
  if (sharedState.eccentricity < 1) {
    sharedState.planetAngle = sharedState.startAngle;
  } else {
    sharedState.openTheta = -getOpenOrbitLimit(sharedState.eccentricity);
  }
  notifyOrbitUpdate(0);
}

function syncMoveButton() {
  if (!toggleMoveBtn || !moveIcon) return;
  if (sharedState.isMoving) {
    moveIcon.src = 'icons/stop.svg';
    moveIcon.alt = window.keplerLanguage.t('stopMovement');
    toggleMoveBtn.setAttribute('aria-label', window.keplerLanguage.t('stopMovement'));
  } else {
    moveIcon.src = 'icons/start.svg';
    moveIcon.alt = window.keplerLanguage.t('movePlanet');
    toggleMoveBtn.setAttribute('aria-label', window.keplerLanguage.t('movePlanet'));
  }
}

if (toggleMoveBtn) {
  toggleMoveBtn.addEventListener('click', () => {
    sharedState.isMoving = !sharedState.isMoving;
    syncMoveButton();
  });
}

function updateOrbitLabel() {
  const e = sharedState.eccentricity;
  const language = window.keplerLanguage;
  if (e === 0) {
    orbitTypeLabel.textContent = `(${language.t('circle')})`;
  } else if (e < 1) {
    orbitTypeLabel.textContent = `(${language.t('ellipse')})`;
  } else if (Math.abs(e - 1) < 0.005) {
    orbitTypeLabel.textContent = `(${language.t('parabola')})`;
  } else {
    orbitTypeLabel.textContent = `(${language.t('hyperbola')})`;
  }
}

slider.addEventListener('input', () => {
  const wasOpenOrbit = sharedState.eccentricity >= 1;
  sharedState.eccentricity = parseFloat(slider.value);
  eccValueText.textContent = sharedState.eccentricity.toFixed(2);
  updateOrbitLabel();
  if (wasOpenOrbit && sharedState.eccentricity < 1) {
    sharedState.planetAngle = sharedState.startAngle;
  }
  if (sharedState.eccentricity >= 1) {
    const lim = getOpenOrbitLimit(sharedState.eccentricity);
    if (sharedState.openTheta > lim || sharedState.openTheta < -lim) {
      sharedState.openTheta = -lim;
    }
  }
  syncSvgVisibility();
  notifyOrbitUpdate(0);
});

// Use one animation loop so the orbit stays consistent while scrolling.
let lastFrameTime = performance.now();

function animateSharedOrbit(now) {
  const dt = Math.max(0.008, Math.min(0.05, (now - lastFrameTime) / 1000));
  lastFrameTime = now;
  if (sunImgEl) {
    const bobOffset = Math.sin(now * 0.0022) * 3;
    sunImgEl.style.transform =
      `translate(-50%, -50%) translateY(${bobOffset.toFixed(2)}px)`;
  }

  if (!sharedState.isMoving) {
    sharedState.currentSpeed = 0;
    sharedState.currentAccel = 0;
    notifyOrbitUpdate(0);
    requestAnimationFrame(animateSharedOrbit);
    return;
  }

  const e = sharedState.eccentricity;
  sharedState.prevSpeed = sharedState.currentSpeed;
  let angularSpeed;

  if (e < 1) {
    const denom = 1 + e * Math.cos(sharedState.planetAngle);
    angularSpeed = EQUAL_AREA_BASE_SPEED * 1.12 *
      (denom * denom) / ((1 + e) * (1 + e));
    sharedState.planetAngle -= angularSpeed * dt;
  } else {
    const limit = getOpenOrbitLimit(e);
    const denom = 1 + e * Math.cos(sharedState.openTheta);
    angularSpeed = EQUAL_AREA_BASE_SPEED * 1.12 *
      (denom * denom) / ((1 + e) * (1 + e));
    sharedState.openTheta += angularSpeed * dt;
    if (e > 1 && sharedState.openTheta >= limit) {
      sharedState.openTheta = -limit;
    } else if (e === 1 && sharedState.openTheta > limit) {
      sharedState.openTheta = -limit;
    }
  }

  sharedState.currentSpeed =
    computeOrbitGeometry().radiusUnits * angularSpeed;
  sharedState.currentAccel = (sharedState.currentSpeed - sharedState.prevSpeed) / dt;

  notifyOrbitUpdate(dt);
  requestAnimationFrame(animateSharedOrbit);
}

function positionTermNote(note, term) {
  const termRect = term.getBoundingClientRect();
  const noteWidth = note.offsetWidth;
  const noteHeight = note.offsetHeight;
  const margin = 8;
  const gap = 6;

  let left = note.classList.contains('dark-note')
    ? termRect.right - noteWidth
    : termRect.left;
  left = Math.max(margin, Math.min(left, window.innerWidth - noteWidth - margin));

  let top = termRect.bottom + gap;
  if (top + noteHeight > window.innerHeight - margin) {
    top = termRect.top - noteHeight - gap;
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - noteHeight - margin));

  note.style.left = `${left}px`;
  note.style.top = `${top}px`;
  note.style.right = 'auto';
}

const openTermNotes = new Map();

function positionOpenTermNotes() {
  openTermNotes.forEach((term, note) => {
    if (note.classList.contains('open')) {
      positionTermNote(note, term);
    } else {
      openTermNotes.delete(note);
    }
  });
}

function closeTermNote(note) {
  note.classList.remove('open');
  openTermNotes.delete(note);
}

// Reusable click-to-open and hover-away-to-close behavior for .term-wrap.
function bindTermWraps() {
  document.querySelectorAll('.term-wrap').forEach((wrap) => {
  const term = wrap.querySelector('.term');
  const note = wrap.querySelector('.term-note');
  if (!term || !note) return;

  if (!note.id) note.id = `term-note-${Math.random().toString(36).slice(2)}`;
  term.dataset.noteId = note.id;
  let hideTimer;

  function scheduleClose() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!term.matches(':hover') && !note.matches(':hover')) {
        closeTermNote(note);
      }
    }, 80);
  }

  term.addEventListener('mouseleave', scheduleClose);
  note.addEventListener('mouseleave', scheduleClose);
  term.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  note.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  });
}

bindTermWraps();
window.bindTermWraps = bindTermWraps;

document.addEventListener('click', (event) => {
  const term = event.target.closest('.term');
  if (!term) return;
  event.stopPropagation();

  const note = document.getElementById(term.dataset.noteId);
  if (!note) return;

  document.querySelectorAll('.term-note.open').forEach((openNote) => {
    if (openNote !== note) closeTermNote(openNote);
  }, true);
  note.classList.toggle('open');
  if (note.classList.contains('open')) {
    document.body.appendChild(note);
    openTermNotes.set(note, term);
    positionTermNote(note, term);
  } else {
    closeTermNote(note);
  }
});

window.addEventListener('resize', positionOpenTermNotes);
window.addEventListener('scroll', positionOpenTermNotes, { passive: true });

// Add gentle scroll momentum and settle near the closest law section.
let scrollVelocity = 0;
let isGliding = false;
let settleTimer = null;
const lawBlocks = Array.from(document.querySelectorAll('.law-block'));

window.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) < 1) return;
  scrollVelocity += e.deltaY * 0.18;
  clearTimeout(settleTimer);

  if (!isGliding) {
    isGliding = true;
    glideScroll();
  }
}, { passive: true });

function glideScroll() {
  scrollVelocity *= 0.91;

  if (Math.abs(scrollVelocity) > 0.35) {
    window.scrollBy(0, scrollVelocity);
    requestAnimationFrame(glideScroll);
  } else {
    scrollVelocity = 0;
    isGliding = false;

    settleTimer = setTimeout(() => {
      if (isGliding || Math.abs(scrollVelocity) > 0) return;
      const currentY = window.scrollY;
      let closest = lawBlocks[0];
      let minDist = Infinity;

      lawBlocks.forEach((sec) => {
        const dist = Math.abs(sec.offsetTop - currentY);
        if (dist < minDist) {
          minDist = dist;
          closest = sec;
        }
      });

      if (minDist > 8 && minDist < window.innerHeight * 0.35) {
        window.scrollTo({ top: closest.offsetTop, behavior: 'smooth' });
      }
    }, 140);
  }
}

syncMoveButton();
updateOrbitLabel();
requestAnimationFrame(animateSharedOrbit);
