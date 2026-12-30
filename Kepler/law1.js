// Law 1 boxes and the main orbit rendering.
const law1Section = document.getElementById('law1');
const boxes1 = law1Section.querySelectorAll('.box');
const resetPlanetBtn = document.getElementById('resetPlanetBtn');

const ellipseImg = document.getElementById('ellipseImg');
const sunImg = document.getElementById('sunImg');
const foci1Img = document.getElementById('foci1Img');
const foci2Img = document.getElementById('foci2Img');
const foci1Label = document.getElementById('foci1Label');
const foci2Label = document.getElementById('foci2Label');
const emptyLabel = document.getElementById('emptyLabel');
const planetImg = document.getElementById('planetImg');
const periImg = document.getElementById('periImg');
const aphImg = document.getElementById('aphImg');
const periLabel = document.getElementById('periLabel');
const aphLabel = document.getElementById('aphLabel');

resetPlanetBtn.addEventListener('click', resetSharedPlanet);

function updateLaw1Visuals() {
  const geometry = computeOrbitGeometry();

  if (geometry.isClosed) {
    const isCircle = geometry.e === 0;

    ellipseImg.style.display = 'block';
    openOrbitPathEl.style.display = 'none';
    openOrbitPathEl.setAttribute('d', '');
    periImg.style.display = isCircle ? 'none' : 'block';
    periLabel.style.display = isCircle ? 'none' : 'block';
    aphImg.style.display = isCircle ? 'none' : 'block';
    aphLabel.style.display = isCircle ? 'none' : 'block';

    foci2Img.style.display = isCircle ? 'none' : 'block';
    foci2Label.style.display = isCircle ? 'none' : 'block';
    emptyLabel.style.display = isCircle ? 'none' : 'block';
    foci1Label.textContent = isCircle
      ? window.keplerLanguage.t('onlyFocus')
      : window.keplerLanguage.t('focus1');

    ellipseImg.style.width = `${geometry.a * 2}px`;
    ellipseImg.style.height = `${geometry.b * 2}px`;
    placeItem(ellipseImg, geometry.cx, geometry.cy);

    placeItem(sunImg, geometry.sunX, geometry.sunY);
    placeItem(foci1Img, geometry.sunX, geometry.sunY);
    placeItem(foci1Label, geometry.sunX, geometry.sunY + 38);

    if (!isCircle) {
      placeItem(foci2Img, geometry.cx + geometry.orbitC, geometry.cy);
      placeItem(foci2Label, geometry.cx + geometry.orbitC, geometry.cy + 24);
      placeItem(emptyLabel, geometry.cx + geometry.orbitC, geometry.cy - 24);
    }

    placeItem(periImg, geometry.cx - geometry.orbitA, geometry.cy);
    placeItem(periLabel, geometry.cx - geometry.orbitA, geometry.cy - 20);
    placeItem(aphImg, geometry.cx + geometry.orbitA, geometry.cy);
    placeItem(aphLabel, geometry.cx + geometry.orbitA, geometry.cy - 20);

    placeItem(planetImg, geometry.px, geometry.py);
  } else {
    ellipseImg.style.display = 'none';
    openOrbitPathEl.style.display = 'block';
    periImg.style.display = 'block';
    periLabel.style.display = 'block';
    aphImg.style.display = 'none';
    aphLabel.style.display = 'none';
    foci2Img.style.display = 'none';
    foci2Label.style.display = 'none';
    emptyLabel.style.display = 'none';
    foci1Label.textContent = window.keplerLanguage.t('focus1');

    placeItem(sunImg, geometry.sunX, geometry.sunY);
    placeItem(foci1Img, geometry.sunX, geometry.sunY);
    placeItem(foci1Label, geometry.sunX, geometry.sunY + 38);

    const perihelionRadius = geometry.p / (1 + geometry.e);
    const periX = geometry.sunX - perihelionRadius;
    const periY = geometry.sunY;
    placeItem(periImg, periX, periY);
    placeItem(periLabel, periX - 18, periY - 22);

    openOrbitPathEl.setAttribute(
      'd',
      buildOpenOrbitPathD(
        geometry.sunX,
        geometry.sunY,
        geometry.p,
        geometry.e,
        geometry.limit
      )
    );
    placeItem(planetImg, geometry.px, geometry.py);
  }

  setKinematicsVisible(isKinematicsActive());
  syncSvgVisibility();
  renderOrbitReadouts(
    sharedState.currentSpeed,
    sharedState.currentAccel,
    geometry.radiusUnits,
    geometry.semiMajorAU,
    geometry.periodYears
  );
}

boxes1.forEach((box, index) => {
  box.addEventListener('click', (event) => {
    if (event.target.closest('.term')) return;
    const isRevealed = box.classList.toggle('revealed');
    const step = index + 1;

    if (step === 1) {
      setFeatureSource('orbit-base-law1', isRevealed, [ellipseImg, sunImg]);
    } else if (step === 2) {
      setFeatureSource('foci-law1', isRevealed, [foci1Img, foci2Img, foci1Label, foci2Label]);
    } else if (step === 3) {
      setFeatureSource('empty-focus-law1', isRevealed, [emptyLabel]);
    } else if (step === 4) {
      setFeatureSource('peri-aph-law1', isRevealed, [periImg, aphImg, periLabel, aphLabel]);
      setFeatureSource('planet-law1', isRevealed, [planetImg]);
      setFeatureSource('kinematics-law1', isRevealed, []);
    } else if (step === 5 && isRevealed) {
      showEccSlider();
    }

    updateLaw1Visuals();
  });
});

onOrbitUpdate(updateLaw1Visuals);
window.addEventListener('resize', updateLaw1Visuals);
updateLaw1Visuals();
