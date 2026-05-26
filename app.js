// Scratch Sushi Kaarten App Logic

// Block Dictionary Database
const blockDatabase = [
  {
    en: "when green flag clicked",
    nl: "wanneer op de groene vlag wordt geklikt",
    category: "Gebeurtenissen",
    catColor: "var(--events-color)",
    desc: "Start je script wanneer er op de groene vlag boven het speelveld wordt geklikt.",
    html: `<div class="scratch-block scratch-events scratch-hat">wanneer op <svg class="scratch-flag-icon" viewBox="0 0 24 24" fill="#5cb85c" style="width:14px;height:14px;display:inline-block;vertical-align:middle;margin:0 2px;"><path d="M4 2v20h2v-8h10l1 2h7v-10h-8l-1-2h-11z"/></svg> wordt geklikt</div>`
  },
  {
    en: "say [Hello!] for [2] seconds",
    nl: "zeg [Hallo!] [2] sec.",
    category: "Uiterlijken",
    catColor: "var(--looks-color)",
    desc: "Laat de sprite gedurende een aantal seconden een tekstballon met tekst tonen.",
    html: `<div class="scratch-block scratch-looks">zeg <span class="scratch-input scratch-input-text">Hallo!</span> <span class="scratch-input">2</span> sec.</div>`
  },
  {
    en: "move [10] steps",
    nl: "neem [10] stappen",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Beweegt de sprite een aantal stappen vooruit (of achteruit bij een negatief getal) in zijn huidige richting.",
    html: `<div class="scratch-block scratch-motion">neem <span class="scratch-input">10</span> stappen</div>`
  },
  {
    en: "turn right [15] degrees",
    nl: "draai ↻ [15] graden",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Draait de sprite met de klok mee (rechtsom) over het opgegeven aantal graden.",
    html: `<div class="scratch-block scratch-motion">draai ↻ <span class="scratch-input">15</span> graden</div>`
  },
  {
    en: "when [space v] key pressed",
    nl: "wanneer [spatiebalk v] is ingedrukt",
    category: "Gebeurtenissen",
    catColor: "var(--events-color)",
    desc: "Start het onderstaande script zodra de geselecteerde toets op het toetsenbord wordt ingedrukt.",
    html: `<div class="scratch-block scratch-events scratch-hat">wanneer <span class="scratch-select">spatiebalk</span> is ingedrukt</div>`
  },
  {
    en: "change y by [10]",
    nl: "verander y met [10]",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Verandert de verticale positie (y) van de sprite. Positief is omhoog, negatief is omlaag.",
    html: `<div class="scratch-block scratch-motion">verander y met <span class="scratch-input">10</span></div>`
  },
  {
    en: "go to x: [0] y: [0]",
    nl: "ga naar x: [0] y: [0]",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Plaatst de sprite direct op de opgegeven x- en y-coördinaten op het speelveld. Het midden is (0,0).",
    html: `<div class="scratch-block scratch-motion">ga naar x: <span class="scratch-input">0</span> y: <span class="scratch-input">0</span></div>`
  },
  {
    en: "point in direction [90]",
    nl: "richt naar [90]",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Draait de sprite in een specifieke richting (90 = rechts, -90 = links, 0 = omhoog, 180 = omlaag). Let op: de PDF noemt dit 'richt naar -90 graden', maar het blok in Scratch 3.0 heet 'richt naar [-90]'.",
    html: `<div class="scratch-block scratch-motion">richt naar <span class="scratch-input">90</span></div>`
  },
  {
    en: "set rotation style [left-right]",
    nl: "maak draaistijl [links-rechts]",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Bepaalt hoe de sprite draait. Met 'links-rechts' spiegelt hij horizontaal in plaats van op zijn kop te draaien.",
    html: `<div class="scratch-block scratch-motion">maak draaistijl <span class="scratch-select">links-rechts</span></div>`
  },
  {
    en: "forever",
    nl: "herhaal",
    category: "Besturen",
    catColor: "var(--control-color)",
    desc: "Een lus die alle codeblokken die er binnenin staan voor eeuwig herhaalt (tot het spel stopt).",
    html: `<div class="scratch-c-block scratch-control">
      <div class="scratch-c-top">herhaal</div>
      <div class="scratch-c-body"><span style="font-size:11px;color:var(--text-muted);">[codeblokken hier]</span></div>
      <div class="scratch-c-bottom"></div>
    </div>`
  },
  {
    en: "wait [1] seconds",
    nl: "wacht [1] sec.",
    category: "Besturen",
    catColor: "var(--control-color)",
    desc: "Pauzeert het script voor het opgegeven aantal seconden (bijv. 0.5 sec is een halve seconde).",
    html: `<div class="scratch-block scratch-control">wacht <span class="scratch-input">1</span> sec.</div>`
  },
  {
    en: "if on edge, bounce",
    nl: "keer om aan de rand",
    category: "Beweging",
    catColor: "var(--motion-color)",
    desc: "Als de sprite de rand van het speelveld raakt, kaatst hij terug in de tegenovergestelde richting.",
    html: `<div class="scratch-block scratch-motion">keer om aan de rand</div>`
  },
  {
    en: "pick random [1] to [10]",
    nl: "willekeurig getal tussen [1] en [10]",
    category: "Functies",
    catColor: "var(--operators-color)",
    desc: "Kiest een willekeurig (toevallig) getal tussen de twee opgegeven getallen.",
    html: `<div class="scratch-reporter scratch-operators">willekeurig getal tussen <span class="scratch-input">1</span> en <span class="scratch-input">10</span></div>`
  },
  {
    en: "if <> then",
    nl: "als <> dan",
    category: "Besturen",
    catColor: "var(--control-color)",
    desc: "Voert de code binnenin alleen uit als de bewering in het zeshoekige vakje waar is.",
    html: `<div class="scratch-c-block scratch-control">
      <div class="scratch-c-top">als <span class="scratch-boolean" style="background:rgba(0,0,0,0.15);width:30px;height:12px;display:inline-block;"></span> dan</div>
      <div class="scratch-c-body"><span style="font-size:11px;color:var(--text-muted);">[codeblokken hier]</span></div>
      <div class="scratch-c-bottom"></div>
    </div>`
  },
  {
    en: "touching [Sprite1]?",
    nl: "raak ik [Sprite1]?",
    category: "Waarnemen",
    catColor: "var(--sensing-color)",
    desc: "Geeft 'waar' terug als de sprite de opgegeven andere sprite raakt. (In de PDF heet dit 'touching Sprite1 ?', in het Nederlands 'raak ik [Sprite1]?').",
    html: `<div class="scratch-boolean scratch-sensing">raak ik <span class="scratch-select">Sprite1</span>?</div>`
  },
  {
    en: "hide",
    nl: "verdwijn",
    category: "Uiterlijken",
    catColor: "var(--looks-color)",
    desc: "Maakt de sprite onzichtbaar op het speelveld.",
    html: `<div class="scratch-block scratch-looks">verdwijn</div>`
  },
  {
    en: "show",
    nl: "verschijn",
    category: "Uiterlijken",
    catColor: "var(--looks-color)",
    desc: "Maakt de sprite weer zichtbaar op het speelveld.",
    html: `<div class="scratch-block scratch-looks">verschijn</div>`
  },
  {
    en: "set [score v] to [0]",
    nl: "maak [score v] [0]",
    category: "Variabelen",
    catColor: "var(--variables-color)",
    desc: "Stelt de waarde van de variabele 'score' (of een andere variabele) in op het gekozen getal.",
    html: `<div class="scratch-block scratch-variables">maak <span class="scratch-select">score</span> 0</div>`
  },
  {
    en: "change [score v] by [1]",
    nl: "verander [score v] met [1]",
    category: "Variabelen",
    catColor: "var(--variables-color)",
    desc: "Verhoogt (of verlaagt bij een negatief getal) de waarde van de variabele 'score' met het opgegeven getal.",
    html: `<div class="scratch-block scratch-variables">verander <span class="scratch-select">score</span> met <span class="scratch-input">1</span></div>`
  }
];

// State variables
let currentStep = 1;
const totalSteps = 9;

// DOM Elements
const stepNavItems = document.querySelectorAll('#step-navigation .step-item');
const stepPanes = document.querySelectorAll('.step-content-pane');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const progressFill = document.getElementById('progress-fill');
const progressPercentage = document.getElementById('progress-percentage');
const modalNederlands = document.getElementById('modal-nederlands');
const btnNederlands = document.getElementById('btn-nederlands');
const modalCloseBtn = document.getElementById('modal-close-btn');
const dictSearch = document.getElementById('dict-search');
const dictResultsContainer = document.getElementById('dict-results-container');
const checkboxes = document.querySelectorAll('.checklist-checkbox');

// 1. Navigation Logic
function showStep(stepNum) {
  if (stepNum < 1 || stepNum > totalSteps) return;
  
  currentStep = stepNum;
  
  // Update sidebar active status
  stepNavItems.forEach(item => {
    if (parseInt(item.getAttribute('data-step')) === stepNum) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Update content panes
  stepPanes.forEach(pane => {
    pane.classList.remove('active');
  });
  document.getElementById(`step-pane-${stepNum}`).classList.add('active');

  // Update Prev/Next buttons state
  btnPrev.disabled = (stepNum === 1);
  if (stepNum === totalSteps) {
    btnNext.innerHTML = 'Klaar! 🎉';
  } else {
    btnNext.innerHTML = 'Volgende Stap ➡️';
  }

  // Scroll main area back to top
  document.querySelector('main.content-area').scrollTop = 0;
}

// Event Listeners for Nav
stepNavItems.forEach(item => {
  item.addEventListener('click', () => {
    const step = parseInt(item.getAttribute('data-step'));
    showStep(step);
  });
});

btnPrev.addEventListener('click', () => {
  if (currentStep > 1) showStep(currentStep - 1);
});

btnNext.addEventListener('click', () => {
  if (currentStep < totalSteps) {
    showStep(currentStep + 1);
  } else {
    // If on the last step, celebrate or show progress reminder
    alert('Super gedaan! Je hebt alle stappen doorlopen. Zorg dat je alle checklist-items hebt afgevinkt voor 100% voltooiing!');
  }
});

// 2. Checklist & Progress Management
function updateProgress() {
  const total = checkboxes.length;
  let checkedCount = 0;
  
  // Track step-specific completion
  const stepCompletion = {};
  for (let i = 1; i <= totalSteps; i++) {
    stepCompletion[i] = { total: 0, checked: 0 };
  }

  checkboxes.forEach(cb => {
    const stepNum = cb.getAttribute('data-check-id').split('-')[0].replace('s', '');
    const isChecked = cb.checked;
    
    stepCompletion[stepNum].total++;
    if (isChecked) {
      checkedCount++;
      stepCompletion[stepNum].checked++;
      cb.closest('.checklist-item').classList.add('checked');
    } else {
      cb.closest('.checklist-item').classList.remove('checked');
    }
  });

  // Update global progress UI
  const percentage = Math.round((checkedCount / total) * 100);
  progressFill.style.width = `${percentage}%`;
  progressPercentage.innerHTML = `${percentage}%`;

  // Update sidebar checkmarks for each step
  stepNavItems.forEach(item => {
    const stepNum = item.getAttribute('data-step');
    const comp = stepCompletion[stepNum];
    if (comp && comp.total > 0 && comp.checked === comp.total) {
      item.classList.add('completed');
    } else {
      item.classList.remove('completed');
    }
  });

  // Save state to localStorage
  saveProgress();
}

function saveProgress() {
  const progressState = {};
  checkboxes.forEach(cb => {
    progressState[cb.getAttribute('data-check-id')] = cb.checked;
  });
  localStorage.setItem('scratch_sushi_progress_v1', JSON.stringify(progressState));
}

function loadProgress() {
  const saved = localStorage.getItem('scratch_sushi_progress_v1');
  if (saved) {
    try {
      const progressState = JSON.parse(saved);
      checkboxes.forEach(cb => {
        const id = cb.getAttribute('data-check-id');
        if (progressState[id] !== undefined) {
          cb.checked = progressState[id];
        }
      });
    } catch (e) {
      console.error('Error loading progress:', e);
    }
  }
  updateProgress();
}

// Event Listeners for checkboxes
checkboxes.forEach(cb => {
  cb.addEventListener('change', updateProgress);
});

// 3. Modal Nederlands Logic
function openModal() {
  modalNederlands.classList.add('open');
}

function closeModal() {
  modalNederlands.classList.remove('open');
}

btnNederlands.addEventListener('click', openModal);
modalCloseBtn.addEventListener('click', closeModal);
modalNederlands.addEventListener('click', (e) => {
  if (e.target === modalNederlands) closeModal();
});

// 4. Block Dictionary Helper
function renderDictionary(searchTerm = '') {
  dictResultsContainer.innerHTML = '';
  
  const query = searchTerm.toLowerCase().trim();
  const filtered = blockDatabase.filter(block => {
    return block.en.toLowerCase().includes(query) || 
           block.nl.toLowerCase().includes(query) || 
           block.category.toLowerCase().includes(query) ||
           block.desc.toLowerCase().includes(query);
  });

  if (filtered.length === 0) {
    dictResultsContainer.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center;padding:12px;">Geen blokken gevonden...</div>';
    return;
  }

  filtered.forEach(block => {
    const entry = document.createElement('div');
    entry.className = 'dict-entry';
    
    entry.innerHTML = `
      <div class="dict-langs">
        <span class="dict-category-tag" style="background-color:${block.catColor}">${block.category}</span>
      </div>
      <div class="dict-block-comparison">
        <div class="dict-block-line">
          <span class="dict-label">NL</span>
          <div>${block.html}</div>
        </div>
        <div class="dict-block-line" style="opacity: 0.7;">
          <span class="dict-label">EN</span>
          <span style="font-family:monospace;font-size:12px;font-weight:bold;color:var(--text-secondary);">${block.en}</span>
        </div>
      </div>
      <div class="dict-desc">${block.desc}</div>
    `;
    dictResultsContainer.appendChild(entry);
  });
}

// Event Listener for Search
dictSearch.addEventListener('input', (e) => {
  renderDictionary(e.target.value);
});

// Init on load
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  renderDictionary();
  showStep(1);
});
