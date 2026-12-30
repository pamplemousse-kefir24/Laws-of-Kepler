// Law 3 boxes, the semi-major axis line, and the orbital period readout.
const law3Section = document.getElementById('law3');
const boxes3 = law3Section.querySelectorAll('.box');

const semiMajorLine = document.getElementById('semiMajorLine');
const semiMajorLabel = document.getElementById('semiMajorLabel');

function updateSemiMajorLabel() {
  semiMajorLabel.innerHTML =
    window.keplerLanguage.t('semiMajorAxisLabel');
  if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise([semiMajorLabel]);
  }
}

window.updateSemiMajorLabel = updateSemiMajorLabel;

function updateLaw3Visuals() {
  const geometry = computeOrbitGeometry();

  if (geometry.isClosed) {
    semiMajorLine.style.display = 'block';
    semiMajorLabel.style.display = '';
    semiMajorLine.setAttribute('x1', geometry.cx);
    semiMajorLine.setAttribute('y1', geometry.cy);
    semiMajorLine.setAttribute('x2', geometry.cx + geometry.orbitA);
    semiMajorLine.setAttribute('y2', geometry.cy);

    placeItem(
      semiMajorLabel,
      geometry.cx + geometry.orbitA * 0.5,
      geometry.cy - 48
    );
  } else {
    semiMajorLine.style.display = 'none';
    semiMajorLabel.style.display = 'none';
    semiMajorLine.setAttribute('x1', 0);
    semiMajorLine.setAttribute('y1', 0);
    semiMajorLine.setAttribute('x2', 0);
    semiMajorLine.setAttribute('y2', 0);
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

boxes3.forEach((box, index) => {
  box.addEventListener('click', (event) => {
    if (event.target.closest('.term')) return;
    const isRevealed = box.classList.toggle('revealed');
    const step = index + 1;

    if (step === 1) {
      setFeatureSource('orbit-base-law3', isRevealed, [ellipseImg, sunImg]);
      setFeatureSource('planet-law3', isRevealed, [planetImg]);
      setFeatureSource('semi-major-law3', isRevealed, [semiMajorLine, semiMajorLabel]);
      setPeriodReadoutVisible(isRevealed);
    } else if (step === 2 && isRevealed) {
      showEccSlider();
    }

    updateLaw3Visuals();
  });
});

onOrbitUpdate(updateLaw3Visuals);
window.addEventListener('resize', updateLaw3Visuals);
updateSemiMajorLabel();
updateLaw3Visuals();
