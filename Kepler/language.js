const translations = {
  en: {
    introTitle: 'How do planets stay in orbit?',
    introDate: 'In 1609, Johannes Kepler published his first two laws of planetary motion. In 1619, he published his third law.',
    introDescription: 'The Sun\'s gravity pulls planets inward while their forward motion carries them through space. Together, these movements keep planets in orbit!',
    introQuestions: 'Why are planet orbits elliptical? Why do planets move faster near the Sun? Why do farther planets take longer to orbit?',
    exploreLaws: 'Explore Kepler\'s laws →',
    resetPlanet: 'Reset planet position',
    languageLabel: 'Language',
    stopMovement: 'Stop planet movement',
    movePlanet: 'Move planet',
    toggleMoveTitle: 'Stop or move planet',
    speed: 'speed:',
    acceleration: 'acceleration:',
    speedNote: 'Units per second (distance $\\div$ time). This shows how far the planet travels along its orbit each second in the simulation.',
    accelNote: 'Units per second squared (change in speed $\\div$ time). A positive ($+$) value means the planet is speeding up; a negative ($-$) value means it is slowing down.',
    radius: 'distance from the Sun ($r$):',
    period: 'orbital period ($T$):',
    semiMajor: 'semi-major axis ($a$):',
    semiMajorAxisLabel: '$a$ (semi-major axis)',
    constant: 'area rate ($\\Delta A/\\Delta t$):',
    dropWedge: 'Drop 1-second wedge',
    removeWedges: 'Remove wedges',
    sweeping: 'Sweeping...',
    eccentricity: 'eccentricity ($e$):',
    circle: 'circle',
    ellipse: 'ellipse',
    parabola: 'parabola',
    hyperbola: 'hyperbola',
    focus1: 'Focus 1',
    focus2: 'Focus 2',
    emptyFocus: 'Empty focus',
    onlyFocus: 'The only focus',
    perihelion: 'Perihelion',
    aphelion: 'Aphelion',
    openPath: 'open path',
    escape: '∞ (escape)',
    area1: 'Area 1',
    area2: 'Area 2',
    law1Title: "Kepler's first law: planetary orbits",
    law2Title: "Kepler's second law: equal areas in equal times",
    law3Title: "Kepler's third law: orbital periods",
    law1Box1: '<span class="term-wrap"><span class="term">Eccentricity</span><span class="term-note">Eccentricity ($e$) is the ratio of the distance between the center and a focus to the semi-major axis: $$e = \\frac{c}{a}$$</span></span> ($e$) measures how stretched an ellipse is. Planetary orbits are usually ellipses; a circle is a special ellipse with $e = 0$.',
    law1Box2: 'In the usual model, the Sun is at one of the two <span class="term-wrap"><span class="term">foci</span><span class="term-note">Foci (singular: focus) are two fixed interior points that define an ellipse; the sum of the distances from any point on the ellipse to both foci is constant.</span></span> of the planet\'s orbit. More precisely, the planet and Sun orbit their shared center of mass. Because the Sun is much more massive, that point is very close to the Sun.',
    law1Box3: 'For a non-circular ellipse, the second focus is empty space. At $e = 0$, both foci coincide at the center.',
    law1Box4: 'For a non-circular ellipse ($e > 0$), the Sun is off-center, so a planet’s distance changes, reaching a closest point (<span class="term-wrap"><span class="term">perihelion</span><span class="term-note">Perihelion is the point in a planet\'s elliptical orbit where it is closest to the Sun ($r = a(1 - e)$).</span></span>) and a farthest point (<span class="term-wrap"><span class="term">aphelion</span><span class="term-note">Aphelion is the point in a planet\'s elliptical orbit where it is farthest from the Sun ($r = a(1 + e)$).</span></span>). At $e = 0$, the orbit is a circle, the Sun is centered, and the distance stays constant.',
    law1Box5: 'For an ellipse, higher eccentricity means a more stretched shape. Values range from $0$ (a circle) to values approaching $1$ (a very thin ellipse).',
    law1Box6: 'Different values of $e$ give different paths:<br>- $e = 0$: A perfect circle.<br>- $0 &lt; e &lt; 1$: An ellipse (closed orbit); higher values mean a more elongated oval.<br>- $e = 1$: A parabolic escape path (not a closed planet orbit).<br>- $e &gt; 1$: A hyperbolic escape path (passes once and leaves).',
    law2Box1: 'An imaginary line from the Sun to a planet sweeps out equal areas in equal times ($\\frac{\\Delta A}{\\Delta t} = \\text{constant}$).',
    law2Box2: 'A planet moves fastest near <span class="term-wrap"><span class="term">perihelion</span><span class="term-note">Perihelion is the point in a planet\'s elliptical orbit where it is closest to the Sun.</span></span> and slowest near <span class="term-wrap"><span class="term">aphelion</span><span class="term-note">Aphelion is the point in a planet\'s elliptical orbit where it is farthest from the Sun.</span></span>.',
    law2Box3: 'Equal time intervals ($\\Delta t$) make wider, shorter wedges near the Sun and narrower, longer wedges farther out. Click <strong>Drop 1-second wedge</strong> to compare two sweeps!',
    law2Box4: 'This speed change comes from conservation of <span class="term-wrap"><span class="term">angular momentum</span><span class="term-note">Angular momentum is given by: $$L = mvr$$ Without an external torque, $L$ stays constant, so a planet speeds up as its distance $r$ decreases.</span></span> along the orbit.',
    law3Box1: 'The square of a planet\'s <span class="term-wrap"><span class="term">orbital period</span><span class="term-note">Orbital period ($T$) is the time it takes a planet to complete one full trip around the Sun (for Earth, $T = 1\\text{ year}$).</span></span> ($T^2$) is proportional to the cube of its <span class="term-wrap"><span class="term">semi-major axis</span><span class="term-note">Semi-major axis ($a$) is half the longest diameter of an ellipse.</span></span> ($a^3$): $$T^2 \\propto a^3$$',
    law3Box2: 'For planets orbiting the Sun, when time is measured in Earth years and distance in <span class="term-wrap"><span class="term">astronomical units</span><span class="term-note">One astronomical unit ($1\\text{ AU}$) is the average distance from Earth to the Sun (about $1.5 \\times 10^8\\text{ km}$).</span></span> ($\\text{AU}$), the formula simplifies to: $$T^2 = a^3$$',
    law3Box3: 'Planets farther from the Sun take much longer to complete an orbit, both because they have a longer path (approximately $2\\pi a$ for a near-circular orbit) and because weaker gravity makes them move more slowly.',
    law3Box4: 'Open paths (parabola and hyperbola, $e \\ge 1$) do not have a repeating orbital period because the object passes the Sun once and escapes.'
  },
  tr: {
    introTitle: 'Gezegenler yörüngede nasıl kalır?',
    introDate: 'Johannes Kepler, gezegen hareketleriyle ilgili ilk iki yasasını 1609\'da, üçüncü yasasını ise 1619\'da yayımladı.',
    introDescription: 'Güneş\'in kütle çekimi gezegenleri içeri doğru çekerken, ileri hareketleri onları uzayda taşır. Bu iki hareket gezegenlerin yörüngede kalmasını sağlar!',
    introQuestions: 'Gezegen yörüngeleri neden elips şeklindedir? Gezegenler Güneş\'e yakınken neden daha hızlı hareket eder? Daha uzaktaki gezegenlerin yörüngelerini tamamlaması neden daha uzun sürer?',
    exploreLaws: 'Kepler yasalarını keşfet →',
    resetPlanet: 'Gezegen konumunu sıfırla',
    languageLabel: 'Dil',
    stopMovement: 'Gezegen hareketini durdur',
    movePlanet: 'Gezegeni hareket ettir',
    toggleMoveTitle: 'Gezegeni durdur veya hareket ettir',
    speed: 'hız:',
    acceleration: 'ivme:',
    speedNote: 'Saniyedeki birim (mesafe $\\div$ zaman). Gezegenin bu simülasyon ölçeğinde yörüngesi boyunca her saniye ne kadar yol aldığını gösterir.',
    accelNote: 'Saniye karede birim ($\\Delta v / \\Delta t$). Pozitif ($+$) günberiye doğru hızlanmayı; negatif ($-$) günöteye doğru yavaşlamayı gösterir.',
    radius: 'Güneş\'e uzaklık ($r$):',
    period: 'yörünge periyodu ($T$):',
    semiMajor: 'yarı büyük eksen ($a$):',
    semiMajorAxisLabel: '$a$ (yarı büyük eksen)',
    constant: 'alan hızı ($\\Delta A/\\Delta t$):',
    dropWedge: '1 saniyelik dilimi bırak',
    removeWedges: 'Dilimleri kaldır',
    sweeping: 'Tarama...',
    eccentricity: 'eksantriklik ($e$):',
    circle: 'çember',
    ellipse: 'elips',
    parabola: 'parabol',
    hyperbola: 'hiperbol',
    focus1: 'Odak 1',
    focus2: 'Odak 2',
    emptyFocus: 'Boş odak',
    onlyFocus: 'Tek odak',
    perihelion: 'Günberi',
    aphelion: 'Günöte',
    openPath: 'açık yol',
    escape: '∞ (kaçış)',
    area1: 'Alan 1',
    area2: 'Alan 2',
    law1Title: "Kepler'in Birinci Gezegen Yörünge Yasası:",
    law2Title: "Kepler'in İkinci Eşit Alanlar Yasası:",
    law3Title: "Kepler'in Üçüncü Periyot Yasası:",
    law1Box1: '<span class="term-wrap"><span class="term">Eksantriklik</span><span class="term-note">Eksantriklik ($e$), merkez ile odak arasındaki uzaklığın yarı büyük eksene oranıdır: $$e = \\frac{c}{a}$$</span></span> ($e$), bir elipsin ne kadar uzamış olduğunu gösterir. Her gezegen Güneş çevresinde bir elips boyunca yörüngede dolaşır; çember $e = 0$ olan özel bir elipstir.',
    law1Box2: 'Güneş, elipsin iki <span class="term-wrap"><span class="term">odağından</span><span class="term-note">Odaklar (tekil: odak), bir elipsi tanımlayan iki sabit iç noktadır; elips üzerindeki herhangi bir noktadan iki odağa olan uzaklıkların toplamı sabittir.</span></span> birinde bulunur. İki cisimli sistemde odak, sistemin kütle merkezidir; Güneş çok daha büyük olduğu için bu nokta Güneş’e çok yakın olur.',
    law1Box3: 'Dairesel olmayan bir elipste ikinci odak boş uzaydır. $e = 0$ olduğunda iki odak merkezin aynı noktasında birleşir.',
    law1Box4: 'Dairesel olmayan bir elipste ($e > 0$), Güneş merkez dışında olduğu için gezegenin Güneş’e uzaklığı değişir; en yakın nokta (<span class="term-wrap"><span class="term">günberi</span><span class="term-note">Günberi, gezegenin Güneş’e en yakın olduğu eliptik yörünge noktasıdır ($r = a(1 - e)$).</span></span>) ve en uzak nokta (<span class="term-wrap"><span class="term">günöte</span><span class="term-note">Günöte, gezegenin Güneş’e en uzak olduğu eliptik yörünge noktasıdır ($r = a(1 + e)$).</span></span>) oluşur. $e = 0$ olduğunda yörünge çemberdir, Güneş merkezde olur ve uzaklık sabit kalır.',
    law1Box5: 'Eksantriklik arttıkça elips daha uzamış olur. Değerler $0$ (çember) ile $1$’e yaklaşan çok uzamış ovalar arasındadır.',
    law1Box6: 'Farklı $e$ değerleri farklı yollar verir:<br>- $e = 0$: Mükemmel çember.<br>- $0 &lt; e &lt; 1$: Elips (kapalı yörünge); daha büyük değer daha uzamış oval anlamına gelir.<br>- $e = 1$: Parabolik kaçış yolu (kapalı gezegen yörüngesi değildir).<br>- $e &gt; 1$: Hiperbolik kaçış yolu (bir kez geçer ve ayrılır).',
    law2Box1: 'Güneşten gezegene çizilen hayali bir doğru, eşit zamanlarda eşit alanlar tarar ($\\frac{\\Delta A}{\\Delta t} = \\text{sabit}$).',
    law2Box2: 'Gezegen <span class="term-wrap"><span class="term">günberi</span><span class="term-note">Günberi, gezegenin Güneş’e en yakın olduğu noktadır.</span></span> yakınında en hızlı, <span class="term-wrap"><span class="term">günöte</span><span class="term-note">Günöte, gezegenin Güneş’e en uzak olduğu noktadır.</span></span> yakınında en yavaştır.',
    law2Box3: 'Eşit zaman aralıkları ($\\Delta t$), Güneş’e yakın yerde geniş ve kısa, daha uzakta dar ve uzun dilimler oluşturur. İki taramayı karşılaştırmak için <strong>Dilimi bırak (1 sn)</strong> düğmesine tıklayın!',
    law2Box4: 'Bu hız değişimi, yörünge boyunca <span class="term-wrap"><span class="term">açısal momentum</span><span class="term-note">Açısal momentum: $$L = mvr$$ Dış tork yoksa $L$ sabittir; bu nedenle uzaklık $r$ azalırken gezegen hızlanır.</span></span> korunmasından gelir.',
    law3Box1: 'Gezegenin <span class="term-wrap"><span class="term">yörünge periyodu</span><span class="term-note">Yörünge periyodu ($T$), gezegenin Güneş çevresinde bir tam tur atma süresidir (Dünya için $T = 1\\text{ yıl}$).</span></span> karesi ($T^2$), <span class="term-wrap"><span class="term">yarı büyük ekseninin</span><span class="term-note">Yarı büyük eksen ($a$), elipsin en uzun çapının yarısıdır.</span></span> küpü ($a^3$) ile orantılıdır: $$T^2 \\propto a^3$$',
    law3Box2: 'Güneş çevresindeki gezegenler için zaman Dünya yılı, uzaklık <span class="term-wrap"><span class="term">astronomik birimler</span><span class="term-note">Bir astronomik birim ($1\\text{ AU}$), Dünya’nın Güneş’e ortalama uzaklığıdır (yaklaşık $1.5 \\times 10^8\\text{ km}$).</span></span> ($\\text{AU}$) ile ölçülürse formül $$T^2 = a^3$$ olur.',
    law3Box3: 'Güneşten daha uzak gezegenler yörüngelerini tamamlamak için çok daha uzun süre alır; hem yolları daha uzundur (yaklaşık olarak $2\\pi a$, özellikle çembere yakın yörüngelerde), hem de daha zayıf yerçekimi nedeniyle daha yavaş hareket ederler.',
    law3Box4: 'Açık yollar (parabol ve hiperbol, $e \\ge 1$) tekrar eden bir yörünge periyoduna sahip değildir; nesne Güneş’in yanından bir kez geçip kaçar.'
  },
  fr: {
    introTitle: 'Comment les planètes restent-elles en orbite ?',
    introDate: 'En 1609, Johannes Kepler a publié ses deux premières lois du mouvement planétaire. En 1619, il a publié sa troisième loi.',
    introDescription: 'La gravité du Soleil attire les planètes vers l’intérieur tandis que leur mouvement vers l’avant les fait avancer dans l’espace. Ensemble, ces mouvements maintiennent les planètes en orbite !',
    introQuestions: 'Pourquoi les orbites des planètes sont-elles elliptiques ? Pourquoi les planètes se déplacent-elles plus vite près du Soleil ? Pourquoi les planètes plus éloignées mettent-elles plus de temps à terminer leur orbite ?',
    exploreLaws: 'Explorer les lois de Kepler →',
    resetPlanet: 'Réinitialiser la position de la planète',
    languageLabel: 'Langue',
    stopMovement: 'Arrêter le mouvement de la planète',
    movePlanet: 'Déplacer la planète',
    toggleMoveTitle: 'Arrêter ou déplacer la planète',
    speed: 'vitesse :',
    acceleration: 'accélération :',
    speedNote: 'Unités par seconde (distance $\\div$ temps). Mesure la distance parcourue par la planète sur son orbite chaque seconde dans l’échelle de cette simulation.',
    accelNote: 'Unités par seconde au carré ($\\Delta v / \\Delta t$). Positif ($+$) signifie accélération vers le périhélie ; négatif ($-$) signifie ralentissement vers l’aphélie.',
    radius: 'distance au Soleil ($r$) :',
    period: 'période orbitale ($T$) :',
    semiMajor: 'demi-grand axe ($a$) :',
    semiMajorAxisLabel: '\\(a\\) (demi-grand axe)',
    constant: 'taux d’aire ($\\Delta A/\\Delta t$) :',
    dropWedge: 'Déposer un secteur de 1 seconde',
    removeWedges: 'Retirer les secteurs',
    sweeping: 'Balayage...',
    eccentricity: 'excentricité ($e$) :',
    circle: 'cercle',
    ellipse: 'ellipse',
    parabola: 'parabole',
    hyperbola: 'hyperbole',
    focus1: 'Foyer 1',
    focus2: 'Foyer 2',
    emptyFocus: 'Foyer vide',
    onlyFocus: 'Le seul foyer',
    perihelion: 'Périhélie',
    aphelion: 'Aphélie',
    openPath: 'trajectoire ouverte',
    escape: '∞ (échappée)',
    area1: 'Aire 1',
    area2: 'Aire 2',
    law1Title: 'Première loi de Kepler sur les orbites planétaires :',
    law2Title: 'Deuxième loi de Kepler sur les aires égales :',
    law3Title: 'Troisième loi de Kepler sur les périodes :',
    law1Box1: '<span class="term-wrap"><span class="term">L’excentricité</span><span class="term-note">L’excentricité ($e$) est le rapport entre la distance du centre à un foyer et le demi-grand axe : $$e = \\frac{c}{a}$$</span></span> ($e$) mesure l’allongement d’une ellipse. Chaque planète orbite autour du Soleil sur une ellipse ; un cercle est une ellipse particulière dont $e = 0$.',
    law1Box2: 'Le Soleil se trouve à l’un des deux <span class="term-wrap"><span class="term">foyers</span><span class="term-note">Les foyers (singulier : foyer) sont deux points fixes intérieurs qui définissent une ellipse ; la somme des distances de tout point de l’ellipse aux deux foyers est constante.</span></span> de l’ellipse. Dans un système à deux corps, le foyer est le centre de masse du système, qui se trouve très près du Soleil parce que celui-ci est beaucoup plus massif.',
    law1Box3: 'Pour une ellipse non circulaire, le deuxième foyer est un espace vide. À $e = 0$, les deux foyers coïncident au centre.',
    law1Box4: 'Pour une ellipse non circulaire ($e > 0$), le Soleil est décentré, donc la distance entre la planète et le Soleil change, avec un point le plus proche (<span class="term-wrap"><span class="term">périhélie</span><span class="term-note">Le périhélie est le point de l’orbite elliptique où la planète est la plus proche du Soleil ($r = a(1 - e)$).</span></span>) et un point le plus éloigné (<span class="term-wrap"><span class="term">aphélie</span><span class="term-note">L’aphélie est le point de l’orbite elliptique où la planète est la plus éloignée du Soleil ($r = a(1 + e)$).</span></span>). À $e = 0$, l’orbite est un cercle, le Soleil est au centre et la distance reste constante.',
    law1Box5: 'Une excentricité plus élevée signifie une ellipse plus allongée. Les valeurs vont de $0$ (cercle) jusqu’à des valeurs proches de $1$ (ovale très allongé).',
    law1Box6: 'Différentes valeurs de $e$ donnent différentes trajectoires :<br>- $e = 0$ : Cercle parfait.<br>- $0 &lt; e &lt; 1$ : Ellipse (orbite fermée) ; une valeur plus élevée signifie un ovale plus allongé.<br>- $e = 1$ : Trajectoire d’échappement parabolique (pas une orbite planétaire fermée).<br>- $e &gt; 1$ : Trajectoire d’échappement hyperbolique (passe une fois puis s’éloigne).',
    law2Box1: 'Une ligne imaginaire du Soleil à la planète balaie des aires égales pendant des temps égaux ($\\frac{\\Delta A}{\\Delta t} = \\text{constante}$).',
    law2Box2: 'Une planète se déplace le plus vite près du <span class="term-wrap"><span class="term">périhélie</span><span class="term-note">Le périhélie est le point où la planète est la plus proche du Soleil.</span></span> et le plus lentement près de l’<span class="term-wrap"><span class="term">aphélie</span><span class="term-note">L’aphélie est le point où la planète est la plus éloignée du Soleil.</span></span>.',
    law2Box3: 'Des intervalles de temps égaux ($\\Delta t$) donnent des secteurs plus larges et courts près du Soleil, et plus étroits et longs plus loin. Cliquez sur <strong>Déposer un secteur (1 s)</strong> pour comparer deux balayages !',
    law2Box4: 'Ce changement de vitesse vient de la conservation du <span class="term-wrap"><span class="term">moment cinétique</span><span class="term-note">Le moment cinétique est donné par : $$L = mvr$$ Sans couple externe, $L$ reste constant ; la planète accélère quand sa distance $r$ diminue.</span></span> le long de l’orbite.',
    law3Box1: 'Le carré de la <span class="term-wrap"><span class="term">période orbitale</span><span class="term-note">La période orbitale ($T$) est le temps nécessaire à une planète pour faire un tour complet autour du Soleil (pour la Terre, $T = 1\\text{ an}$).</span></span> d’une planète ($T^2$) est proportionnel au cube de son <span class="term-wrap"><span class="term">demi-grand axe</span><span class="term-note">Le demi-grand axe ($a$) est la moitié du plus long diamètre d’une ellipse.</span></span> ($a^3$) : $$T^2 \\propto a^3$$',
    law3Box2: 'Pour les planètes qui orbitent autour du Soleil, lorsque le temps est mesuré en années terrestres et la distance en <span class="term-wrap"><span class="term">unités astronomiques</span><span class="term-note">Une unité astronomique ($1\\text{ AU}$) est la distance moyenne de la Terre au Soleil (environ $1.5 \\times 10^8\\text{ km}$).</span></span> ($\\text{AU}$), la formule devient : $$T^2 = a^3$$',
    law3Box3: 'Les planètes plus éloignées du Soleil mettent beaucoup plus longtemps à compléter une orbite, leur trajet est plus long (approximativement $2\\pi a$ pour une orbite presque circulaire) et une gravité plus faible les fait avancer plus lentement.',
    law3Box4: 'Les trajectoires ouvertes (parabole et hyperbole, $e \\ge 1$) n’ont pas de période orbitale répétée, car l’objet passe une fois près du Soleil puis s’échappe.'
  }
};

const languageSelect = document.createElement('select');
languageSelect.id = 'languageSelect';
languageSelect.setAttribute('aria-label', 'Language');
languageSelect.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:1000;min-width:135px;padding:9px 34px 9px 12px;border:1px solid #30363d;border-radius:12px;background:#161b22;color:#f0f6fc;font-family:inherit;font-size:.9rem;font-weight:600;cursor:pointer;';

[
  ['tr', 'Türkçe'],
  ['fr', 'Français'],
  ['en', 'English']
].forEach(([language, fullLabel]) => {
  const option = document.createElement('option');
  option.value = language;
  option.textContent = fullLabel;
  languageSelect.appendChild(option);
});

languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));
document.body.appendChild(languageSelect);

function t(key) {
  const language = document.documentElement.lang || 'en';
  return translations[language]?.[key] ?? translations.en[key] ?? key;
}

function setLanguage(language) {
  if (!translations[language]) language = 'en';
  document.documentElement.lang = language;
  languageSelect.value = language;
  languageSelect.setAttribute('aria-label', t('languageLabel'));
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.setAttribute('title', t(element.dataset.i18nTitle));
  });
  localStorage.setItem('kepler-language', language);
  if (window.updateOrbitLabel) window.updateOrbitLabel();
  if (window.updateLaw1Visuals) window.updateLaw1Visuals();
  if (window.updateLaw2Visuals) window.updateLaw2Visuals(0);
  if (window.updateDropWedgeLanguage) window.updateDropWedgeLanguage();
  if (window.updateLaw3Visuals) window.updateLaw3Visuals();
  if (window.updateSemiMajorLabel) window.updateSemiMajorLabel();
  if (window.bindTermWraps) window.bindTermWraps();
  if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
}

const savedLanguage = localStorage.getItem('kepler-language') || 'en';
setLanguage(savedLanguage);
window.keplerLanguage = { t, setLanguage };
