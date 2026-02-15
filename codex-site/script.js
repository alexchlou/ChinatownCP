const SECTION_AFFECT = {
  "Photo Wall in Chinatown Supermarket": { shame: 86, fear: 72, reassurance: 48, unease: 60 },
  "The mainstream legal lens: due process, coercion, and reputational harm": {
    shame: 64,
    fear: 67,
    reassurance: 34,
    unease: 77,
  },
  "Chinatown common sense: practical order-making under perceived enforcement gaps": {
    shame: 71,
    fear: 58,
    reassurance: 73,
    unease: 49,
  },
  "A second conflict: English-language condemnation, Chinese-language pushback": {
    shame: 63,
    fear: 54,
    reassurance: 61,
    unease: 69,
  },
  "Fieldwork reflection: different Chinatowns, different enforcement aesthetics": {
    shame: 57,
    fear: 70,
    reassurance: 46,
    unease: 84,
  },
  default: { shame: 52, fear: 52, reassurance: 52, unease: 52 },
};

const TIMELINE_EVENTS = [
  {
    year: "2010",
    title: "Mainstream legal criticism",
    detail:
      "The New York Times report framed the wall as a stress test for civil and legal rights, centering coercion and reputational harm.",
  },
  {
    year: "2016",
    title: "X platform trace",
    detail:
      "A social media trace on X showed a similarly structured wall, indicating continuity rather than isolated spectacle.",
  },
  {
    year: "2024",
    title: "Xiaohongshu recirculation",
    detail:
      "The wall reappeared as a meme-like Chinatown experience, with comment threads functioning as an affective digital jury.",
  },
  {
    year: "2025",
    title: "Fieldwork confirmation",
    detail:
      "Fieldwork in Manhattan Chinatown found the wall still operating, curated over time as enduring infrastructure.",
  },
];

const ROLE_VIEW = {
  shopkeeper:
    "Store logic emphasizes immediate deterrence, rapid settlement, and visible order-making when formal enforcement is perceived as unreliable.",
  shopper:
    "For regular shoppers, the wall can signal both reassurance and discomfort: community protection paired with ambient moral surveillance.",
  accused:
    "For an accused person, the bargain is affective and coercive: pay now, or risk public display, stigma, and police threat.",
};

const JURY_VIEW = {
  amusement: {
    text: "Comment mood foregrounds spectacle and humor, reducing doctrinal debate while normalizing visibility as sanction.",
    affect: { shame: 68, fear: 42, reassurance: 61, unease: 48 },
  },
  recognition: {
    text: "Comment mood shifts toward diaspora wayfinding and practical recognition, framing the wall as familiar neighborhood governance.",
    affect: { shame: 61, fear: 49, reassurance: 72, unease: 52 },
  },
  irritation: {
    text: "Comment mood challenges method and fairness, moving from entertainment toward critique of merchant tactics.",
    affect: { shame: 58, fear: 62, reassurance: 40, unease: 74 },
  },
  unease: {
    text: "Comment mood centers potential misidentification and reputational harm, amplifying concerns over digital permanence.",
    affect: { shame: 64, fear: 74, reassurance: 28, unease: 88 },
  },
};

const GAME_SCENES = [
  {
    title: "Round 1 - In-store incident",
    prompt:
      "A staff member sees suspected low-value theft near the aisle. Which immediate response do you choose?",
    options: [
      {
        label: "Call NYPD and preserve CCTV evidence",
        effect: { order: 6, dignity: 10, legalSafety: 14, trust: -4 },
        feedback:
          "Formal procedure is slower, but legal safety and dignity increase for everyone in the store.",
      },
      {
        label: "Demand immediate cash repayment on-site",
        effect: { order: 14, dignity: -12, legalSafety: -18, trust: 4 },
        feedback:
          "Deterrence feels immediate, but coercive settlement raises legal exposure and reputational risk.",
      },
      {
        label: "Issue warning and escort the shopper out",
        effect: { order: 4, dignity: 8, legalSafety: 7, trust: 3 },
        feedback: "Short-term de-escalation reduces conflict but may not fully deter repeated incidents.",
      },
    ],
  },
  {
    title: "Round 2 - Visibility strategy",
    prompt:
      "Staff propose a stronger warning system. Which display strategy should your store adopt this week?",
    options: [
      {
        label: "Install a visible photo wall with faces and labels",
        effect: { order: 16, dignity: -16, legalSafety: -12, trust: 2 },
        feedback:
          "Public visibility creates strong deterrence, but dignity and legal protection decline sharply.",
      },
      {
        label: "Keep an internal incident binder, no public display",
        effect: { order: 8, dignity: 11, legalSafety: 12, trust: 4 },
        feedback:
          "Documentation stays useful for staff while avoiding public shaming and lowering legal vulnerability.",
      },
      {
        label: "Post anonymized policy signage only",
        effect: { order: 6, dignity: 7, legalSafety: 10, trust: 1 },
        feedback:
          "General warning is less dramatic but keeps deterrence and procedural legitimacy more balanced.",
      },
    ],
  },
  {
    title: "Round 3 - Platform circulation",
    prompt:
      "A post about your store goes viral on Xiaohongshu and comment threads become a 'digital jury.' What do you do?",
    options: [
      {
        label: "Remove identifiable images and publish a policy statement",
        effect: { order: 2, dignity: 14, legalSafety: 13, trust: 10 },
        feedback:
          "You lose some theatrical deterrence but gain legitimacy, reduce lasting stigma, and calm backlash.",
      },
      {
        label: "Defend the wall publicly as necessary self-help",
        effect: { order: 9, dignity: -7, legalSafety: -6, trust: -5 },
        feedback:
          "Supporters applaud toughness, but polarization grows and legal exposure remains active.",
      },
      {
        label: "Ignore comments and keep practices unchanged",
        effect: { order: 5, dignity: -5, legalSafety: -4, trust: -9 },
        feedback:
          "Short-term workload stays low, but distrust and reputational drift expand across digital audiences.",
      },
    ],
  },
  {
    title: "Round 4 - Future model",
    prompt:
      "You redesign loss prevention for next quarter. Choose the model that will define your store culture.",
    options: [
      {
        label: "Expand shame-based wall practices",
        effect: { order: 12, dignity: -15, legalSafety: -10, trust: -6 },
        feedback:
          "Order is highly visible, but emotional costs and potential rights conflicts intensify over time.",
      },
      {
        label: "Adopt CCTV + receipt checks for all customers",
        effect: { order: 10, dignity: -5, legalSafety: 3, trust: -4 },
        feedback:
          "Control becomes standardized and preemptive, trading personal stigma for ambient suspicion.",
      },
      {
        label: "Use staff training + selective formal reporting",
        effect: { order: 7, dignity: 11, legalSafety: 12, trust: 8 },
        feedback:
          "Deterrence grows more gradual, but legitimacy and community trust improve in the long run.",
      },
    ],
  },
];

const GAME_BASE_SCORES = { order: 50, dignity: 50, legalSafety: 50, trust: 50 };

function clampScore(value) {
  return Math.max(0, Math.min(100, value));
}

function setActiveChip(buttons, activeValue, key) {
  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset[key] === activeValue);
  });
}

function updateAffectMeter(values) {
  const meter = document.getElementById("affective-meter");
  if (!meter) return;

  Object.entries(values).forEach(([emotion, score]) => {
    const bar = meter.querySelector(`i[data-emotion="${emotion}"]`);
    const label = meter.querySelector(`b[data-value="${emotion}"]`);
    if (bar) bar.style.width = `${score}%`;
    if (label) label.textContent = String(score);
  });
}

function mapSectionToAffect(sectionHeading) {
  return SECTION_AFFECT[sectionHeading] || SECTION_AFFECT.default;
}

function parsePaperBlocks(text) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  if (blocks.length < 4) {
    throw new Error("Unexpected paper format.");
  }

  const [titleBlock, authorBlock, abstractBlock, ...restBlocks] = blocks;
  return { titleBlock, authorBlock, abstractBlock, restBlocks };
}

function renderPaperMeta(titleBlock, authorBlock, abstractBlock) {
  const titleLines = titleBlock.split("\n").map((line) => line.trim()).filter(Boolean);
  const title = titleLines[0] || "Pay or Be Shamed:";
  const subtitle = titleLines.slice(1).join(" ");

  const titleEl = document.getElementById("paper-title");
  const subtitleEl = document.getElementById("paper-subtitle");
  const authorEl = document.getElementById("paper-author");
  if (titleEl) {
    titleEl.textContent = title;
    titleEl.dataset.title = title;
  }
  if (subtitleEl && subtitle) subtitleEl.textContent = subtitle;
  if (authorEl) authorEl.textContent = authorBlock.trim();

  const abstractLines = abstractBlock.split("\n").map((line) => line.trim()).filter(Boolean);
  const abstractText = abstractLines.find((line) => line.startsWith("Abstract:")) || "";
  const keywordsText = abstractLines.find((line) => line.startsWith("Keywords:")) || "";

  const abstractEl = document.getElementById("abstract-text");
  const keywordsEl = document.getElementById("keywords-text");
  if (abstractEl) abstractEl.textContent = abstractText;
  if (keywordsEl) keywordsEl.textContent = keywordsText;
}

function renderPaperSections(restBlocks) {
  const paperContent = document.getElementById("paper-content");
  if (!paperContent) return;

  restBlocks.forEach((block) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) return;

    const heading = lines[0];
    const bodyLines = lines.slice(1);

    const section = document.createElement("article");
    section.className = "paper-section";
    section.dataset.heading = heading;

    const sectionTitle = document.createElement("h3");
    sectionTitle.textContent = heading;
    section.appendChild(sectionTitle);

    if (heading === "References") {
      section.classList.add("references");
      const list = document.createElement("ol");
      bodyLines.forEach((line) => {
        const item = document.createElement("li");
        item.textContent = line;
        list.appendChild(item);
      });
      section.appendChild(list);
    } else {
      bodyLines.forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        section.appendChild(paragraph);
      });
    }

    paperContent.appendChild(section);
  });
}

async function loadAndRenderPaper() {
  const response = await fetch("paper.txt");
  if (!response.ok) {
    throw new Error(`Failed to load paper text: ${response.status}`);
  }

  const text = await response.text();
  const { titleBlock, authorBlock, abstractBlock, restBlocks } = parsePaperBlocks(text);
  renderPaperMeta(titleBlock, authorBlock, abstractBlock);
  renderPaperSections(restBlocks);
}

function setupUniverseSwitch() {
  const buttons = Array.from(document.querySelectorAll("#universe-switcher .chip"));
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.universe;
      if (!target) return;
      document.body.className = `universe-${target}`;
      setActiveChip(buttons, target, "universe");
    });
  });
}

function setupTimeline() {
  const slider = document.getElementById("timeline-slider");
  const eventBox = document.getElementById("timeline-event");
  const progress = document.getElementById("timeline-progress");
  const jumps = document.getElementById("timeline-jumps");

  if (!slider || !eventBox || !progress || !jumps) return;

  jumps.innerHTML = "";
  const jumpButtons = TIMELINE_EVENTS.map((event, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timeline-jump";
    button.dataset.index = String(index);
    button.textContent = event.year;
    button.addEventListener("click", () => {
      slider.value = String(index);
      render(index);
    });
    jumps.appendChild(button);
    return button;
  });

  const setActiveJump = (index) => {
    jumpButtons.forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === index);
    });
  };

  const render = (index) => {
    const safeIndex = Math.max(0, Math.min(TIMELINE_EVENTS.length - 1, index));
    const event = TIMELINE_EVENTS[safeIndex];
    eventBox.innerHTML = `<strong>${event.year} - ${event.title}</strong><br>${event.detail}`;
    progress.style.width = `${(safeIndex / (TIMELINE_EVENTS.length - 1)) * 100}%`;
    setActiveJump(safeIndex);
  };

  slider.addEventListener("input", (event) => {
    render(Number(event.target.value));
  });

  render(Number(slider.value));
}

function setupRoleSwitch() {
  const buttons = Array.from(document.querySelectorAll("#role-switcher .chip"));
  const output = document.getElementById("role-output");
  if (!output) return;

  const render = (role) => {
    output.textContent = ROLE_VIEW[role] || ROLE_VIEW.shopkeeper;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const role = button.dataset.role;
      if (!role) return;
      setActiveChip(buttons, role, "role");
      render(role);
    });
  });

  render("shopkeeper");
}

function setupJurySwitch() {
  const buttons = Array.from(document.querySelectorAll("#jury-switcher .chip"));
  const output = document.getElementById("jury-output");
  if (!output) return;

  const render = (mood) => {
    const state = JURY_VIEW[mood] || JURY_VIEW.amusement;
    output.textContent = state.text;
    updateAffectMeter(state.affect);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const mood = button.dataset.jury;
      if (!mood) return;
      setActiveChip(buttons, mood, "jury");
      render(mood);
    });
  });

  render("amusement");
}

function setupCompareSlider() {
  const slider = document.getElementById("compare-slider");
  const stage = document.getElementById("compare-stage");
  if (!slider || !stage) return;

  const render = (value) => {
    stage.style.setProperty("--split", `${value}%`);
  };

  slider.addEventListener("input", (event) => {
    render(Number(event.target.value));
  });

  render(Number(slider.value));
}

function deriveGameAffect(scores) {
  return {
    shame: clampScore(Math.round((100 - scores.dignity) * 0.7 + scores.order * 0.2)),
    fear: clampScore(Math.round(scores.order * 0.45 + (100 - scores.trust) * 0.55)),
    reassurance: clampScore(Math.round(scores.trust * 0.5 + scores.legalSafety * 0.5)),
    unease: clampScore(Math.round((100 - scores.legalSafety) * 0.55 + (100 - scores.dignity) * 0.45)),
  };
}

function evaluateGameEnding(scores) {
  if (scores.order >= 65 && scores.dignity >= 60 && scores.legalSafety >= 60 && scores.trust >= 55) {
    return {
      title: "Ending: Balanced Governance",
      summary:
        "Deterrence remains visible while dignity and legal safety stay relatively strong. The store keeps order without maximizing stigma.",
    };
  }

  if (scores.order >= 70 && scores.dignity < 45) {
    return {
      title: "Ending: Punitive Order",
      summary:
        "Control is immediate and dramatic, but community dignity and rights safeguards erode. Visibility becomes punishment.",
    };
  }

  if (scores.order >= 60 && scores.trust < 45) {
    return {
      title: "Ending: Suspicion Loop",
      summary:
        "The store appears secure, yet shoppers absorb continuous suspicion. Governance shifts from care to ambient anxiety.",
    };
  }

  if (scores.order < 45) {
    return {
      title: "Ending: Fragile Deterrence",
      summary:
        "The environment feels less coercive, but deterrence remains weak and staff confidence declines under repeated incidents.",
    };
  }

  return {
    title: "Ending: Unstable Hybrid",
    summary:
      "Mixed tactics create partial gains and partial harms. The store avoids collapse, but legitimacy and emotional order stay contested.",
  };
}

function setupMiniGame() {
  const roundEl = document.getElementById("game-round");
  const titleEl = document.getElementById("game-title");
  const promptEl = document.getElementById("game-prompt");
  const choicesEl = document.getElementById("game-choices");
  const feedbackEl = document.getElementById("game-feedback");
  const nextBtn = document.getElementById("game-next");
  const restartBtn = document.getElementById("game-restart");
  const endingEl = document.getElementById("game-ending");
  const logEl = document.getElementById("game-log");

  if (
    !roundEl ||
    !titleEl ||
    !promptEl ||
    !choicesEl ||
    !feedbackEl ||
    !nextBtn ||
    !restartBtn ||
    !endingEl ||
    !logEl
  ) {
    return;
  }

  const scoreKeys = ["order", "dignity", "legalSafety", "trust"];
  const state = {
    sceneIndex: 0,
    scores: { ...GAME_BASE_SCORES },
    history: [],
    locked: false,
    finished: false,
  };

  const setScoreUI = () => {
    scoreKeys.forEach((key) => {
      const bar = document.querySelector(`[data-game-bar="${key}"]`);
      const value = document.querySelector(`[data-game-value="${key}"]`);
      if (bar) bar.style.width = `${state.scores[key]}%`;
      if (value) value.textContent = String(state.scores[key]);
    });
  };

  const renderLog = () => {
    logEl.innerHTML = "";
    state.history.slice(-6).forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry;
      logEl.appendChild(item);
    });
  };

  const renderEnding = () => {
    const ending = evaluateGameEnding(state.scores);
    roundEl.textContent = `Completed / ${GAME_SCENES.length} rounds`;
    titleEl.textContent = "Simulation Complete";
    promptEl.textContent = "Review the dashboard and replay with a different governance strategy.";
    choicesEl.innerHTML = "";
    feedbackEl.textContent = "No further choices. Press Restart to play again.";
    endingEl.textContent = `${ending.title} - ${ending.summary}`;
    nextBtn.disabled = true;
    nextBtn.textContent = "Completed";
  };

  const renderScene = () => {
    if (state.finished) {
      renderEnding();
      return;
    }

    const scene = GAME_SCENES[state.sceneIndex];
    roundEl.textContent = `Round ${state.sceneIndex + 1} / ${GAME_SCENES.length}`;
    titleEl.textContent = scene.title;
    promptEl.textContent = scene.prompt;
    feedbackEl.textContent = "Choose one action to continue.";
    endingEl.textContent = "";

    choicesEl.innerHTML = "";
    scene.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "game-choice";
      button.textContent = option.label;
      button.addEventListener("click", () => {
        if (state.locked || state.finished) return;

        state.locked = true;
        scoreKeys.forEach((key) => {
          const delta = option.effect[key] || 0;
          state.scores[key] = clampScore(state.scores[key] + delta);
        });

        state.history.push(`R${state.sceneIndex + 1} - Option ${optionIndex + 1}: ${option.label}`);
        renderLog();
        setScoreUI();
        updateAffectMeter(deriveGameAffect(state.scores));

        feedbackEl.textContent = option.feedback;
        Array.from(choicesEl.querySelectorAll(".game-choice")).forEach((choice) => {
          choice.disabled = true;
        });
        button.classList.add("selected");

        nextBtn.disabled = false;
      });

      choicesEl.appendChild(button);
    });

    nextBtn.textContent = state.sceneIndex < GAME_SCENES.length - 1 ? "Next Round" : "See Ending";
    nextBtn.disabled = true;
  };

  const resetGame = () => {
    state.sceneIndex = 0;
    state.scores = { ...GAME_BASE_SCORES };
    state.history = [];
    state.locked = false;
    state.finished = false;

    setScoreUI();
    renderLog();
    renderScene();
    updateAffectMeter(deriveGameAffect(state.scores));
  };

  nextBtn.addEventListener("click", () => {
    if (state.finished || !state.locked) return;

    if (state.sceneIndex < GAME_SCENES.length - 1) {
      state.sceneIndex += 1;
      state.locked = false;
      renderScene();
      return;
    }

    state.finished = true;
    renderEnding();
  });

  restartBtn.addEventListener("click", () => {
    resetGame();
  });

  resetGame();
}

function setupGameLauncher() {
  const openBtn = document.getElementById("game-open");
  const gameGrid = document.getElementById("game-grid");

  if (!openBtn || !gameGrid) return;

  const triggerBurst = () => {
    openBtn.classList.remove("burst");
    // Force reflow so animation can replay on repeated clicks/intervals.
    // eslint-disable-next-line no-unused-expressions
    openBtn.offsetWidth;
    openBtn.classList.add("burst");
    window.setTimeout(() => {
      openBtn.classList.remove("burst");
    }, 720);
  };

  const focusFirstChoice = () => {
    const firstChoice = document.querySelector("#game-choices .game-choice");
    if (firstChoice) {
      window.setTimeout(() => {
        firstChoice.focus();
      }, 180);
    }
  };

  const openGame = ({ scroll = false } = {}) => {
    gameGrid.classList.remove("game-grid-hidden");
    gameGrid.classList.add("is-open");
    gameGrid.setAttribute("aria-hidden", "false");

    if (scroll) {
      gameGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    focusFirstChoice();
  };

  // Auto-open on page load so users can play immediately.
  openGame({ scroll: false });
  window.setTimeout(triggerBurst, 280);
  window.setTimeout(triggerBurst, 920);

  openBtn.addEventListener("click", () => {
    const restartBtn = document.getElementById("game-restart");
    if (restartBtn) {
      restartBtn.click();
    }
    openGame({ scroll: true });
    triggerBurst();
  });

  // Keep subtle periodic firecracker bursts to attract clicks.
  window.setInterval(() => {
    if (document.visibilityState === "visible") {
      triggerBurst();
    }
  }, 3000);
}
function setupRevealAnimation() {
  const nodes = Array.from(document.querySelectorAll(".section-reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function setupSectionAffectSync() {
  const sections = Array.from(document.querySelectorAll(".paper-section:not(.references)"));
  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const heading = entry.target.dataset.heading || "default";
        updateAffectMeter(mapSectionToAffect(heading));
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));

  const firstHeading = sections[0].dataset.heading || "default";
  updateAffectMeter(mapSectionToAffect(firstHeading));
}

function showLoadError(error) {
  const paperContent = document.getElementById("paper-content");
  if (!paperContent) return;
  const note = document.createElement("article");
  note.className = "paper-section";
  note.innerHTML = `<h3>Load Error</h3><p>${error.message}</p><p>Preview with a local server (for example: <code>python3 -m http.server</code>) so the browser can fetch <code>paper.txt</code>.</p>`;
  paperContent.appendChild(note);
}

async function init() {
  setupUniverseSwitch();
  setupTimeline();
  setupRoleSwitch();
  setupJurySwitch();
  setupCompareSlider();
  setupMiniGame();
  setupGameLauncher();
  setupRevealAnimation();

  try {
    await loadAndRenderPaper();
    setupSectionAffectSync();
  } catch (error) {
    showLoadError(error);
  }
}

init();
