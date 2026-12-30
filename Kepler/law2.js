// Law 2 boxes, wedge sweeps, and the Sun-to-planet radius line.
const law2Section = document.getElementById('law2');
const boxes2 = law2Section.querySelectorAll('.box');

const dropWedgeBtn = document.getElementById('dropWedgeBtn');
const removeWedgesBtn = document.getElementById('removeWedgesBtn');
const radiusLine = document.getElementById('radiusLine');
const droppedWedge1 = document.getElementById('droppedWedge1');
const droppedWedge2 = document.getElementById('droppedWedge2');
const activeSweepPath = document.getElementById('activeSweepPath');
const areaLabelA = document.getElementById('areaLabelA');
const areaLabelB = document.getElementById('areaLabelB');
const wedgeConstantBox = document.querySelector('.wedge-constant');

const SWEEP_DURATION = 1.0; // seconds per dropped wedge
let isSweeping = false;
let sweepElapsed = 0;
let activeTrail = [];
let savedWedges = [];
let wedgeControlsShown = false;
let progressResetTimer = null;
let sweepStartedAt = 0;

function updateDropWedgeLanguage() {
  const label = dropWedgeBtn.querySelector('span');
  label.textContent = window.keplerLanguage.t(isSweeping ? 'sweeping' : 'dropWedge');
}

window.updateDropWedgeLanguage = updateDropWedgeLanguage;

function setWedgeProgress(progress, active = true) {
  dropWedgeBtn.style.setProperty(
    '--sweep-progress',
    `${Math.max(0, Math.min(100, progress))}%`
  );
  dropWedgeBtn.classList.toggle('progress-active', active);
}

function buildWedgeFromPoints(sunX, sunY, pts, unitPx) {
  let d = `M ${sunX.toFixed(1)} ${sunY.toFixed(1)}`;
  let areaPx = 0;

  for (let i = 0; i < pts.length; i++) {
    d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
    if (i > 0) {
      areaPx += 0.5 * Math.abs(
        (pts[i - 1].x - sunX) * (pts[i].y - sunY) -
        (pts[i - 1].y - sunY) * (pts[i].x - sunX)
      );
    }
  }
  d += ' Z';

  const midPt = pts[Math.floor(pts.length / 2)] || { x: sunX, y: sunY };
  const labelX = sunX + (midPt.x - sunX) * 0.6;
  const labelY = sunY + (midPt.y - sunY) * 0.6;
  const areaUnits = areaPx / (unitPx * unitPx);

  return { d, areaUnits, labelX, labelY };
}

function clearAllWedges() {
  savedWedges = [];
  isSweeping = false;
  sweepElapsed = 0;
  sweepStartedAt = 0;
  activeTrail = [];
  activeSweepPath.setAttribute('d', '');
  droppedWedge1.setAttribute('d', '');
  droppedWedge2.setAttribute('d', '');
  setElementsActive([activeSweepPath, droppedWedge1, droppedWedge2, areaLabelA, areaLabelB], false);
  dropWedgeBtn.disabled = false;
  updateDropWedgeLanguage();
  dropWedgeBtn.classList.remove('sweeping');
  clearTimeout(progressResetTimer);
  setWedgeProgress(0, false);
  setAreaRateReadout(null);
}

dropWedgeBtn.addEventListener('click', () => {
  if (isSweeping) return;
  const geometry = computeOrbitGeometry();
  isSweeping = true;
  sweepElapsed = 0;
  sweepStartedAt = performance.now();
  activeTrail = [{ x: geometry.px, y: geometry.py }];
  dropWedgeBtn.disabled = true;
  updateDropWedgeLanguage();
  dropWedgeBtn.classList.add('sweeping');
  clearTimeout(progressResetTimer);
  setWedgeProgress(0);
  setElementsActive([activeSweepPath], true);
  syncSvgVisibility();
});

removeWedgesBtn.addEventListener('click', () => {
  clearAllWedges();
  syncSvgVisibility();
});

function updateLaw2Visuals(dt = 0) {
  const geometry = computeOrbitGeometry();

  radiusLine.setAttribute('x1', geometry.sunX);
  radiusLine.setAttribute('y1', geometry.sunY);
  radiusLine.setAttribute('x2', geometry.px);
  radiusLine.setAttribute('y2', geometry.py);

  if (isSweeping) {
    sweepElapsed = Math.min(
      (performance.now() - sweepStartedAt) / 1000,
      SWEEP_DURATION
    );
    if (dt > 0) activeTrail.push({ x: geometry.px, y: geometry.py });

    const liveWedge = buildWedgeFromPoints(
      geometry.sunX,
      geometry.sunY,
      activeTrail,
      geometry.unitPx
    );
    activeSweepPath.setAttribute('d', liveWedge.d);
    const progress = (sweepElapsed / SWEEP_DURATION) * 100;
    setWedgeProgress(progress);
    setAreaRateReadout(liveWedge.areaUnits / Math.max(sweepElapsed, 0.001));

    if (sweepElapsed >= SWEEP_DURATION) {
      if (activeTrail.length > 2) {
        savedWedges.push(liveWedge);
        setAreaRateReadout(liveWedge.areaUnits / SWEEP_DURATION);
        if (savedWedges.length > 2) savedWedges.shift();
      }

      isSweeping = false;
      activeTrail = [];
      activeSweepPath.setAttribute('d', '');
      setElementsActive([activeSweepPath], false);
      dropWedgeBtn.disabled = false;
      updateDropWedgeLanguage();
      dropWedgeBtn.classList.remove('sweeping');
      setWedgeProgress(100);
      progressResetTimer = setTimeout(() => setWedgeProgress(0, false), 350);
    }
  }

  const wedgeEls = [droppedWedge1, droppedWedge2];
  const labelEls = [areaLabelA, areaLabelB];

  for (let i = 0; i < 2; i++) {
    const wData = savedWedges[i];
    if (wedgeControlsShown && wData) {
      wedgeEls[i].setAttribute('d', wData.d);
      labelEls[i].textContent =
        `${window.keplerLanguage.t(i === 0 ? 'area1' : 'area2')}: ${wData.areaUnits.toFixed(2)} u²`;
      placeItem(labelEls[i], wData.labelX, wData.labelY);
      setElementsActive([wedgeEls[i], labelEls[i]], true);
    } else {
      wedgeEls[i].setAttribute('d', '');
      setElementsActive([wedgeEls[i], labelEls[i]], false);
    }
  }

  syncSvgVisibility();
  renderOrbitReadouts(
    sharedState.currentSpeed,
    sharedState.currentAccel,
    geometry.radiusUnits,
    geometry.semiMajorAU,
    geometry.periodYears
  );
}

slider.addEventListener('input', () => {
  clearAllWedges();
});

boxes2.forEach((box, index) => {
  box.addEventListener('click', (event) => {
    if (event.target.closest('.term')) return;
    const isRevealed = box.classList.toggle('revealed');
    const step = index + 1;

    if (step === 1) {
      wedgeConstantBox.classList.toggle('active', isRevealed);
      setFeatureSource('orbit-base-law2', isRevealed, [ellipseImg, sunImg]);
      setFeatureSource('planet-law2', isRevealed, [planetImg]);
      setFeatureSource('radius-line-law2', isRevealed, [radiusLine]);
      setRadiusReadoutVisible(isRevealed);
    } else if (step === 2) {
      setFeatureSource('peri-aph-law2', isRevealed, [periImg, aphImg, periLabel, aphLabel]);
      setFeatureSource('kinematics-law2', isRevealed, []);
      setKinematicsVisible(isKinematicsActive());
    } else if (step === 3) {
      wedgeControlsShown = isRevealed;
      dropWedgeBtn.classList.toggle('active', isRevealed);
      removeWedgesBtn.classList.toggle('active', isRevealed);
      if (!isRevealed) {
        clearAllWedges();
      }
    } else if (step === 4 && isRevealed) {
      showEccSlider();
    }

    updateLaw2Visuals(0);
  });
});

onOrbitUpdate(updateLaw2Visuals);
window.addEventListener('resize', () => updateLaw2Visuals(0));
updateLaw2Visuals(0);
