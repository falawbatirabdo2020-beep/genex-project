const ORGANISM_STORAGE_KEY = "selectedOrganism";

const navigateWithFeedback = (element, targetPage, options = {}) => {
  if (!element) {
    return;
  }

  const {
    delay = 400,
    scale = 1.06,
    className = "",
  } = options;

  element.addEventListener("click", () => {
    if (element.dataset.navigating === "true") {
      return;
    }

    element.dataset.navigating = "true";

    if (className) {
      element.classList.add(className);
    }

    if (typeof element.animate === "function") {
      element.animate(
        [
          { transform: "scale(1)" },
          { transform: `scale(${scale})` },
          { transform: "scale(1.01)" },
        ],
        {
          duration: delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
    }

    window.setTimeout(() => {
      window.location.href = targetPage;
    }, delay);
  });
};

const setupSplashPage = () => {
  if (!document.body.classList.contains("index-page")) {
    return;
  }

  window.setTimeout(() => {
    window.location.href = "home.html";
  }, 3000);
};

const setupHomePage = () => {
  if (!document.body.classList.contains("home-page")) {
    return;
  }

  const startButton = document.getElementById("startExploration");
  const organismButtons = Array.from(document.querySelectorAll(".home-page .organism-button"));
  const savedOrganism = localStorage.getItem(ORGANISM_STORAGE_KEY) || "Human";

  organismButtons.forEach((button) => {
    const isSelected = button.textContent.trim() === savedOrganism;
    button.classList.toggle("is-selected", isSelected);

    button.addEventListener("click", () => {
      organismButtons.forEach((item) => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
      localStorage.setItem(ORGANISM_STORAGE_KEY, button.textContent.trim());
    });
  });

  if (!localStorage.getItem(ORGANISM_STORAGE_KEY)) {
    localStorage.setItem(ORGANISM_STORAGE_KEY, savedOrganism);
  }

  navigateWithFeedback(startButton, "cell.html", { delay: 360, scale: 1.04 });
};

const getSelectedOrganism = () => {
  const saved = (localStorage.getItem(ORGANISM_STORAGE_KEY) || "Human").trim().toLowerCase();

  if (saved === "plant") {
    return { key: "plant", label: "Plant Cell" };
  }

  if (saved === "bacteria") {
    return { key: "bacteria", label: "Bacterial Cell" };
  }

  if (saved === "animal") {
    return { key: "animal", label: "Animal Cell" };
  }

  return { key: "animal", label: "Human Cell" };
};

const setupCellPage = () => {
  if (!document.body.classList.contains("cell-page")) {
    return;
  }

  const cellTrigger = document.getElementById("cellTrigger");
  const pageLabel = document.querySelector(".cell-page .page-label");
  const pageHint = document.querySelector(".cell-page .page-hint");

  if (!cellTrigger) {
    return;
  }

  const organism = getSelectedOrganism();
  document.body.dataset.organism = organism.key;

  if (pageLabel) {
    pageLabel.textContent = organism.label;
  }

  if (pageHint) {
    pageHint.textContent = organism.key === "bacteria"
      ? "Click the bacterial cell to zoom deeper"
      : "Click the cell to zoom deeper";
  }

  const cellMarkup = {
    animal: `
      <span class="cell-light"></span>
      <span class="cell-membrane"></span>
      <span class="cell-cytoplasm"></span>
      <span class="cell-er er-one"></span>
      <span class="cell-er er-two"></span>
      <span class="mitochondrion mito-one"><span class="mitochondrion-fold"></span></span>
      <span class="mitochondrion mito-two"><span class="mitochondrion-fold"></span></span>
      <span class="mitochondrion mito-three"><span class="mitochondrion-fold"></span></span>
      <span class="ribosome-cluster ribosomes-one"></span>
      <span class="ribosome-cluster ribosomes-two"></span>
      <span class="cell-nucleus-glow"></span>
      <span class="cell-nucleus"><span class="cell-nucleolus"></span></span>
    `,
    plant: `
      <span class="cell-wall"></span>
      <span class="cell-membrane"></span>
      <span class="cell-cytoplasm"></span>
      <span class="central-vacuole"></span>
      <span class="chloroplast chloroplast-one"></span>
      <span class="chloroplast chloroplast-two"></span>
      <span class="chloroplast chloroplast-three"></span>
      <span class="chloroplast chloroplast-four"></span>
      <span class="mitochondrion mito-one"><span class="mitochondrion-fold"></span></span>
      <span class="mitochondrion mito-two"><span class="mitochondrion-fold"></span></span>
      <span class="ribosome-cluster ribosomes-one"></span>
      <span class="cell-nucleus-glow"></span>
      <span class="cell-nucleus plant-nucleus"><span class="cell-nucleolus"></span></span>
    `,
    bacteria: `
      <span class="cell-light"></span>
      <span class="cell-membrane"></span>
      <span class="cell-cytoplasm"></span>
      <span class="nucleoid-region"></span>
      <span class="bacterial-loop bacterial-loop-one"></span>
      <span class="bacterial-loop bacterial-loop-two"></span>
      <span class="ribosome-cluster ribosomes-one"></span>
      <span class="ribosome-cluster ribosomes-two"></span>
      <span class="flagellum"></span>
      <span class="pilus pilus-one"></span>
      <span class="pilus pilus-two"></span>
    `,
  };

  cellTrigger.innerHTML = cellMarkup[organism.key];
  navigateWithFeedback(cellTrigger, "nucleus.html", { delay: 420, scale: 1.08, className: "zooming" });
};

const setupNucleusPage = () => {
  navigateWithFeedback(
    document.getElementById("nucleusTrigger"),
    "chromosome.html",
    { delay: 420, scale: 1.08, className: "zooming" },
  );
};

const setupChromosomePage = () => {
  navigateWithFeedback(
    document.getElementById("chromosomeTrigger"),
    "dna.html",
    { delay: 420, scale: 1.08, className: "zooming" },
  );
};

const renderDnaModel = () => {
  const dnaModel = document.getElementById("dnaModel");
  const dnaTrigger = document.getElementById("dnaTrigger");

  if (!dnaModel || !dnaTrigger) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const STEPS = 56;
  const RADIUS = 78;
  const PITCH = 15.5;
  const PERSPECTIVE = 760;
  const CENTER_X = 600;
  const CENTER_Y = 210;
  const X_SCALE = 1.08;
  const Y_SCALE = 0.9;
  const PAIR_SEQUENCE = [
    ["A", "T"],
    ["G", "C"],
    ["T", "A"],
    ["C", "G"],
  ];

  dnaModel.innerHTML = "";

  const createElement = (name, attributes = {}) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  };

  const projectPoint = (x, y, z) => {
    const depth = (x + RADIUS) / (RADIUS * 2);
    const scale = PERSPECTIVE / (PERSPECTIVE + x + 180);

    return {
      px: CENTER_X + (z * X_SCALE * scale),
      py: CENTER_Y + (y * Y_SCALE * scale),
      scale,
      depth,
    };
  };

  const leftPoints = [];
  const rightPoints = [];
  const pairData = [];

  for (let index = 0; index < STEPS; index += 1) {
    const ratio = index / (STEPS - 1);
    const angle = ratio * Math.PI * 4.8;
    const z = (index - ((STEPS - 1) / 2)) * PITCH;

    const left = projectPoint(Math.cos(angle) * RADIUS, Math.sin(angle) * RADIUS, z);
    const right = projectPoint(Math.cos(angle + Math.PI) * RADIUS, Math.sin(angle + Math.PI) * RADIUS, z);
    const pair = PAIR_SEQUENCE[(index * 7 + 3) % PAIR_SEQUENCE.length];

    leftPoints.push(left);
    rightPoints.push(right);
    pairData.push({
      leftBase: pair[0],
      rightBase: pair[1],
      left,
      right,
      depth: (left.depth + right.depth) / 2,
      scale: (left.scale + right.scale) / 2,
    });
  }

  const pathFromPoints = (points) => points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.px.toFixed(2)} ${point.py.toFixed(2)}`)
    .join(" ");

  const defs = createElement("defs");
  defs.innerHTML = `
    <linearGradient id="backboneGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.95"></stop>
      <stop offset="50%" stop-color="#a8b3c7" stop-opacity="0.82"></stop>
      <stop offset="100%" stop-color="#64748b" stop-opacity="0.88"></stop>
    </linearGradient>
    <linearGradient id="bondGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.85"></stop>
      <stop offset="100%" stop-color="#64748b" stop-opacity="0.55"></stop>
    </linearGradient>
    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6" result="blur"></feGaussianBlur>
      <feMerge>
        <feMergeNode in="blur"></feMergeNode>
        <feMergeNode in="SourceGraphic"></feMergeNode>
      </feMerge>
    </filter>
  `;
  dnaModel.appendChild(defs);

  const backLayer = createElement("g", { class: "dna-layer dna-back-layer" });
  const frontLayer = createElement("g", { class: "dna-layer dna-front-layer" });
  dnaModel.append(backLayer, frontLayer);

  dnaModel.insertBefore(createElement("path", {
    d: pathFromPoints(leftPoints),
    class: "dna-backbone-path",
  }), backLayer);

  dnaModel.insertBefore(createElement("path", {
    d: pathFromPoints(rightPoints),
    class: "dna-backbone-path",
  }), backLayer);

  pairData
    .sort((a, b) => a.depth - b.depth)
    .forEach((pair) => {
      const layer = pair.depth < 0.5 ? backLayer : frontLayer;
      const opacity = 0.28 + (pair.depth * 0.72);
      const radius = 7 + (pair.scale * 6);
      const strokeWidth = 3 + (pair.scale * 3.2);

      layer.append(
        createElement("line", {
          x1: pair.left.px.toFixed(2),
          y1: pair.left.py.toFixed(2),
          x2: pair.right.px.toFixed(2),
          y2: pair.right.py.toFixed(2),
          class: "dna-bond-line",
          "stroke-width": strokeWidth.toFixed(2),
          opacity: (opacity * 0.9).toFixed(3),
        }),
        createElement("circle", {
          cx: pair.left.px.toFixed(2),
          cy: pair.left.py.toFixed(2),
          r: radius.toFixed(2),
          class: `dna-base-circle dna-base-${pair.leftBase.toLowerCase()}`,
          opacity: opacity.toFixed(3),
        }),
        createElement("circle", {
          cx: pair.right.px.toFixed(2),
          cy: pair.right.py.toFixed(2),
          r: radius.toFixed(2),
          class: `dna-base-circle dna-base-${pair.rightBase.toLowerCase()}`,
          opacity: opacity.toFixed(3),
        }),
      );
    });

  navigateWithFeedback(dnaTrigger, "transcription.html", { delay: 420, scale: 1.05, className: "is-active" });
};

const setupTranscriptionPage = () => {
  const transcriptionModel = document.getElementById("transcriptionModel");
  const transcriptionToggle = document.getElementById("transcriptionToggle");
  const transcriptionSpeed = document.getElementById("transcriptionSpeed");
  const transcriptionShell = document.querySelector(".transcription-shell");

  if (!transcriptionModel || !transcriptionToggle || !transcriptionSpeed) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const STEPS = 28;
  const CENTER_X = 600;
  const CENTER_Y = 210;
  const RADIUS = 58;
  const PITCH = 23;
  const BUBBLE_SIZE = 3.2;
  const pairTemplate = ["A", "T", "G", "C", "T", "A", "G", "C", "A", "T", "C", "G"];
  const transcriptionMap = { A: "U", T: "A", G: "C", C: "G" };

  const createSvg = (name, attributes = {}) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  };

  transcriptionModel.innerHTML = "";

  const defs = createSvg("defs");
  defs.innerHTML = `
    <linearGradient id="txBackbone" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.92"></stop>
      <stop offset="100%" stop-color="#64748b" stop-opacity="0.82"></stop>
    </linearGradient>
    <linearGradient id="txBond" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.55"></stop>
      <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.24"></stop>
    </linearGradient>
    <linearGradient id="txMrna" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.96"></stop>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.78"></stop>
    </linearGradient>
  `;
  transcriptionModel.appendChild(defs);

  const backboneGroup = createSvg("g", { class: "tx-backbones" });
  const bubbleGroup = createSvg("g", { class: "tx-bubble" });
  const mrnaGroup = createSvg("g", { class: "tx-mrna" });
  const polymeraseGroup = createSvg("g", { class: "tx-polymerase" });
  transcriptionModel.append(backboneGroup, bubbleGroup, mrnaGroup, polymeraseGroup);

  const leftPath = createSvg("path", { class: "tx-backbone-path", fill: "none" });
  const rightPath = createSvg("path", { class: "tx-backbone-path", fill: "none" });
  const leftBubblePath = createSvg("path", { class: "tx-bubble-path", fill: "none" });
  const rightBubblePath = createSvg("path", { class: "tx-bubble-path", fill: "none" });
  backboneGroup.append(leftPath, rightPath);
  bubbleGroup.append(leftBubblePath, rightBubblePath);

  const polymerase = createSvg("g", { class: "tx-polymerase-node" });
  polymerase.innerHTML = `
    <ellipse cx="0" cy="0" rx="44" ry="28"></ellipse>
    <ellipse cx="-8" cy="-4" rx="20" ry="12" class="tx-polymerase-core"></ellipse>
  `;
  polymeraseGroup.appendChild(polymerase);

  const points = [];
  const bonds = [];
  const mrnaBases = [];
  const mrnaLetters = [];

  for (let index = 0; index < STEPS; index += 1) {
    const ratio = index / (STEPS - 1);
    const angle = ratio * Math.PI * 3.4;
    const z = (index - ((STEPS - 1) / 2)) * PITCH;
    const yOffset = Math.sin(angle) * RADIUS;

    points.push({
      x: CENTER_X + z,
      leftY: CENTER_Y + yOffset,
      rightY: CENTER_Y - yOffset,
      templateBase: pairTemplate[index % pairTemplate.length],
    });

    const bond = createSvg("line", { class: "tx-bond-line" });
    const mrnaBase = createSvg("circle", { class: "tx-mrna-base", r: "10" });
    const mrnaLetter = createSvg("text", { class: "tx-mrna-letter" });

    bubbleGroup.appendChild(bond);
    mrnaGroup.append(mrnaBase, mrnaLetter);

    bonds.push(bond);
    mrnaBases.push(mrnaBase);
    mrnaLetters.push(mrnaLetter);
  }

  const buildPath = (side, progress) => points.map((point, index) => {
    const distance = Math.abs(index - progress);
    const bubbleStrength = Math.max(0, 1 - (distance / BUBBLE_SIZE));
    const spread = bubbleStrength * 24;
    const y = side === "left" ? point.leftY - spread : point.rightY + spread;
    return `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(" ");

  let running = false;
  let progress = 0;
  let lastFrame = performance.now();

  const render = (now) => {
    const dt = Math.min(40, now - lastFrame) / 1000;
    lastFrame = now;

    if (running) {
      progress += dt * Number(transcriptionSpeed.value) * 2.1;
      if (progress >= STEPS - 1) {
        progress = STEPS - 1;
        running = false;
        transcriptionToggle.textContent = "Restart";
      }
    }

    const activeIndex = Math.min(STEPS - 1, progress);
    leftPath.setAttribute("d", buildPath("left", -20));
    rightPath.setAttribute("d", buildPath("right", -20));
    leftBubblePath.setAttribute("d", buildPath("left", activeIndex));
    rightBubblePath.setAttribute("d", buildPath("right", activeIndex));

    points.forEach((point, index) => {
      const distance = Math.abs(index - activeIndex);
      const bubbleStrength = Math.max(0, 1 - (distance / BUBBLE_SIZE));
      const spread = bubbleStrength * 24;
      const leftY = point.leftY - spread;
      const rightY = point.rightY + spread;
      const transcriptReady = index <= activeIndex;
      const mrnaY = rightY + 64 + (index * 1.8);
      const mrnaBase = transcriptionMap[point.templateBase];

      bonds[index].setAttribute("x1", point.x.toFixed(2));
      bonds[index].setAttribute("y1", leftY.toFixed(2));
      bonds[index].setAttribute("x2", point.x.toFixed(2));
      bonds[index].setAttribute("y2", rightY.toFixed(2));
      bonds[index].setAttribute("opacity", `${0.16 + ((1 - bubbleStrength) * 0.42)}`);

      mrnaBases[index].setAttribute("cx", point.x.toFixed(2));
      mrnaBases[index].setAttribute("cy", mrnaY.toFixed(2));
      mrnaBases[index].setAttribute("opacity", transcriptReady ? "0.95" : "0");

      mrnaLetters[index].setAttribute("x", point.x.toFixed(2));
      mrnaLetters[index].setAttribute("y", (mrnaY + 4).toFixed(2));
      mrnaLetters[index].setAttribute("opacity", transcriptReady ? "0.95" : "0");
      mrnaLetters[index].textContent = mrnaBase;
    });

    const polymerasePoint = points[Math.min(STEPS - 1, Math.floor(activeIndex))];
    const polymeraseY = CENTER_Y + 8 + (Math.sin(activeIndex * 0.6) * 10);
    polymerase.setAttribute("transform", `translate(${polymerasePoint.x.toFixed(2)} ${polymeraseY.toFixed(2)})`);

    requestAnimationFrame(render);
  };

  transcriptionToggle.addEventListener("click", () => {
    if (progress >= STEPS - 1 && !running) {
      progress = 0;
    }

    running = !running;
    transcriptionToggle.textContent = running ? "Pause" : progress >= STEPS - 1 ? "Restart" : "Start";
  });

  if (transcriptionShell) {
    transcriptionShell.addEventListener("click", (event) => {
      if (event.target.closest(".transcription-controls")) {
        return;
      }

      if (transcriptionShell.dataset.navigating === "true") {
        return;
      }

      transcriptionShell.dataset.navigating = "true";
      transcriptionShell.classList.add("is-transitioning");

      if (typeof transcriptionShell.animate === "function") {
        transcriptionShell.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.03)" },
            { transform: "scale(1.01)" },
          ],
          {
            duration: 420,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          },
        );
      }

      window.setTimeout(() => {
        window.location.href = "translation.html";
      }, 420);
    });
  }

  requestAnimationFrame(render);
};

const setupTranslationPage = () => {
  const translationModel = document.getElementById("translationModel");
  const translationShell = document.querySelector(".translation-shell");

  if (!translationModel) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CODONS = ["AUG", "GCU", "UUU", "GGA", "CAA", "UAC", "ACC", "GUG"];
  const AMINO_ACIDS = ["Met", "Ala", "Phe", "Gly", "Gln", "Tyr", "Thr", "Val"];
  const START_X = 210;
  const STEP_X = 92;
  const BASE_Y = 320;
  const RIBOSOME_Y = 252;

  const createSvg = (name, attributes = {}) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  };

  translationModel.innerHTML = "";

  const defs = createSvg("defs");
  defs.innerHTML = `
    <linearGradient id="tlMrna" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.94"></stop>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.82"></stop>
    </linearGradient>
    <linearGradient id="tlRibosome" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.96"></stop>
      <stop offset="100%" stop-color="#64748b" stop-opacity="0.92"></stop>
    </linearGradient>
  `;
  translationModel.appendChild(defs);

  const mrnaGroup = createSvg("g", { class: "tl-mrna" });
  const chainGroup = createSvg("g", { class: "tl-chain" });
  const ribosomeGroup = createSvg("g", { class: "tl-ribosome" });
  translationModel.append(mrnaGroup, chainGroup, ribosomeGroup);

  mrnaGroup.appendChild(createSvg("line", {
    x1: "120",
    y1: `${BASE_Y}`,
    x2: "1080",
    y2: `${BASE_Y}`,
    class: "tl-mrna-line",
  }));

  CODONS.forEach((codon, index) => {
    const codonX = START_X + (index * STEP_X);
    const codonGroup = createSvg("g", { class: "tl-codon" });

    codon.split("").forEach((base, baseIndex) => {
      const baseCircle = createSvg("circle", {
        cx: `${codonX + (baseIndex * 18)}`,
        cy: `${BASE_Y}`,
        r: "11",
        class: "tl-mrna-base",
      });

      const baseText = createSvg("text", {
        x: `${codonX + (baseIndex * 18)}`,
        y: `${BASE_Y + 4}`,
        class: "tl-mrna-letter",
      });
      baseText.textContent = base;

      codonGroup.append(baseCircle, baseText);
    });

    mrnaGroup.appendChild(codonGroup);
  });

  const ribosome = createSvg("g", { class: "tl-ribosome-node" });
  ribosome.innerHTML = `
    <ellipse cx="0" cy="-10" rx="76" ry="44" class="tl-ribosome-top"></ellipse>
    <ellipse cx="0" cy="26" rx="62" ry="34" class="tl-ribosome-bottom"></ellipse>
  `;
  ribosomeGroup.appendChild(ribosome);

  const chainNodes = [];
  const chainLinks = [];

  AMINO_ACIDS.forEach((amino) => {
    const link = createSvg("line", { class: "tl-chain-link" });
    const node = createSvg("g", { class: "tl-amino-node" });
    node.innerHTML = `
      <circle cx="0" cy="0" r="16" class="tl-amino-circle"></circle>
      <text x="0" y="4" class="tl-amino-label">${amino}</text>
    `;
    chainGroup.append(link, node);
    chainLinks.push(link);
    chainNodes.push(node);
  });

  let lastFrame = performance.now();
  let phase = 0;

  const render = (now) => {
    const dt = Math.min(40, now - lastFrame) / 1000;
    lastFrame = now;
    phase += dt * 0.42;

    const rawProgress = ((Math.sin(phase) + 1) / 2) * (CODONS.length - 1);
    const codonIndex = Math.floor(rawProgress);
    const codonOffset = rawProgress - codonIndex;
    const ribosomeX = START_X + (rawProgress * STEP_X) + 18;

    ribosome.setAttribute(
      "transform",
      `translate(${ribosomeX.toFixed(2)} ${(RIBOSOME_Y + (Math.sin(phase * 2) * 4)).toFixed(2)})`,
    );

    chainNodes.forEach((node, index) => {
      const visible = index <= codonIndex;
      const nodeX = ribosomeX - 18 - (index * 26);
      const nodeY = 154 - (index * 18) - (codonOffset * 4);

      node.setAttribute("transform", `translate(${nodeX.toFixed(2)} ${nodeY.toFixed(2)})`);
      node.setAttribute("opacity", visible ? "1" : "0");

      if (index === 0) {
        chainLinks[index].setAttribute("opacity", "0");
        return;
      }

      const prevX = ribosomeX - 18 - ((index - 1) * 26);
      const prevY = 154 - ((index - 1) * 18) - (codonOffset * 4);
      chainLinks[index].setAttribute("x1", prevX.toFixed(2));
      chainLinks[index].setAttribute("y1", prevY.toFixed(2));
      chainLinks[index].setAttribute("x2", nodeX.toFixed(2));
      chainLinks[index].setAttribute("y2", nodeY.toFixed(2));
      chainLinks[index].setAttribute("opacity", visible ? "0.86" : "0");
    });

    requestAnimationFrame(render);
  };

  navigateWithFeedback(translationShell, "protein.html", {
    delay: 420,
    scale: 1.03,
    className: "is-transitioning",
  });

  requestAnimationFrame(render);
};

const setupProteinPage = () => {
  const proteinModel = document.getElementById("proteinModel");
  const proteinInfo = document.getElementById("proteinInfo");
  const proteinNext = document.getElementById("proteinNext");
  const mutationCodon = document.getElementById("mutationCodon");
  const mutationTarget = document.getElementById("mutationTarget");
  const applyMutation = document.getElementById("applyMutation");
  const resetMutation = document.getElementById("resetMutation");

  if (!proteinModel || !proteinInfo || !mutationCodon || !mutationTarget || !applyMutation || !resetMutation) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const originalCodons = ["AUG", "GCU", "UUU", "GGA", "CAA", "UAC", "ACC", "GUG"];
  const codonMap = {
    AUG: "Met",
    GCU: "Ala",
    UUU: "Phe",
    GGA: "Gly",
    CAA: "Gln",
    UAC: "Tyr",
    ACC: "Thr",
    GUG: "Val",
    UGA: "Stop",
  };
  const linearPoints = [
    { x: 160, y: 286 },
    { x: 258, y: 280 },
    { x: 356, y: 286 },
    { x: 454, y: 280 },
    { x: 552, y: 286 },
    { x: 650, y: 280 },
    { x: 748, y: 286 },
    { x: 846, y: 280 },
  ];
  const foldedPoints = [
    { x: 264, y: 336, z: 0.18 },
    { x: 352, y: 252, z: 0.82 },
    { x: 470, y: 348, z: 0.38 },
    { x: 604, y: 224, z: 0.96 },
    { x: 724, y: 318, z: 0.52 },
    { x: 642, y: 420, z: 0.14 },
    { x: 486, y: 436, z: 0.62 },
    { x: 334, y: 372, z: 0.9 },
  ];

  const createSvg = (name, attributes = {}) => {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  };

  const lerp = (start, end, t) => start + ((end - start) * t);

  proteinModel.innerHTML = "";

  const defs = createSvg("defs");
  defs.innerHTML = `
    <linearGradient id="proteinLink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.88"></stop>
      <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.56"></stop>
    </linearGradient>
    <radialGradient id="proteinNode" cx="30%" cy="25%" r="72%">
      <stop offset="0%" stop-color="#fde68a"></stop>
      <stop offset="100%" stop-color="#f59e0b"></stop>
    </radialGradient>
  `;
  proteinModel.appendChild(defs);

  const shadow = createSvg("ellipse", {
    cx: "560",
    cy: "486",
    rx: "260",
    ry: "36",
    class: "protein-shadow",
  });
  const linkLayer = createSvg("g", { class: "protein-links" });
  const nodeLayer = createSvg("g", { class: "protein-nodes" });
  proteinModel.append(shadow, linkLayer, nodeLayer);

  const proteinState = {
    codons: [...originalCodons],
    fold: 0,
    targetFold: 1,
    hoverIndex: -1,
    time: 0,
    nodes: [],
    links: [],
    labels: [],
    mutatedIndex: -1,
  };

  originalCodons.forEach((codon, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `Codon ${index + 1} (${codon})`;
    mutationCodon.appendChild(option);

    const link = createSvg("line", { class: "protein-link" });
    const node = createSvg("g", {
      class: "protein-node",
      tabindex: "0",
      "data-index": String(index),
    });
    node.innerHTML = `
      <circle class="protein-node-core" r="22" fill="url(#proteinNode)"></circle>
      <circle class="protein-node-glow" r="30"></circle>
      <text class="protein-node-label" y="5">${(codonMap[codon] || "Mut").slice(0, 3)}</text>
    `;

    const label = createSvg("text", { class: "protein-node-name" });
    linkLayer.appendChild(link);
    nodeLayer.append(node, label);
    proteinState.links.push(link);
    proteinState.nodes.push(node);
    proteinState.labels.push(label);
  });

  const renderProtein = () => {
    proteinState.codons.forEach((codon, index) => {
      const amino = codonMap[codon] || "Mut";
      const from = linearPoints[index];
      const to = foldedPoints[index];
      const breathing = Math.sin((proteinState.time * 0.0014) + (index * 0.65)) * (2 + (to.z * 1.4));
      const x = lerp(from.x, to.x, proteinState.fold);
      const y = lerp(from.y, to.y + breathing, proteinState.fold);
      const depth = lerp(0.18, to.z, proteinState.fold);
      const scale = 0.88 + (depth * 0.34);
      const highlighted = proteinState.hoverIndex === index;
      const mutated = proteinState.mutatedIndex === index;

      proteinState.nodes[index].setAttribute(
        "transform",
        `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(mutated ? scale * 1.14 : highlighted ? scale * 1.06 : scale).toFixed(3)})`,
      );
      proteinState.nodes[index].style.opacity = `${0.58 + (depth * 0.52)}`;
      proteinState.nodes[index].style.filter = mutated
        ? `drop-shadow(0 0 24px rgba(74, 222, 128, 0.38)) drop-shadow(0 12px 18px rgba(2, 6, 23, ${0.16 + depth * 0.18}))`
        : `drop-shadow(0 10px 16px rgba(2, 6, 23, ${0.12 + depth * 0.16}))`;

      const circle = proteinState.nodes[index].querySelector(".protein-node-core");
      const glow = proteinState.nodes[index].querySelector(".protein-node-glow");
      circle.setAttribute("stroke", highlighted ? "rgba(255,255,255,0.5)" : "rgba(255,247,237,0.22)");
      circle.setAttribute("stroke-width", mutated ? "2.6" : highlighted ? "2" : "1.2");
      circle.setAttribute("fill", mutated ? "url(#proteinNodeMut)" : "url(#proteinNode)");
      circle.style.opacity = `${0.72 + (depth * 0.3)}`;
      glow.setAttribute("opacity", mutated ? "0.9" : highlighted ? "0.45" : "0");

      proteinState.labels[index].setAttribute("x", x.toFixed(2));
      proteinState.labels[index].setAttribute("y", (y - 34).toFixed(2));
      proteinState.labels[index].textContent = `${amino} • ${codon}`;
      proteinState.labels[index].setAttribute("opacity", highlighted || mutated ? "1" : "0");

      if (index === 0) {
        proteinState.links[index].setAttribute("opacity", "0");
        return;
      }

      const prevFrom = linearPoints[index - 1];
      const prevTo = foldedPoints[index - 1];
      const prevBreathing = Math.sin((proteinState.time * 0.0014) + ((index - 1) * 0.65)) * (2 + (prevTo.z * 1.4));
      const prevX = lerp(prevFrom.x, prevTo.x, proteinState.fold);
      const prevY = lerp(prevFrom.y, prevTo.y + prevBreathing, proteinState.fold);

      proteinState.links[index].setAttribute("x1", prevX.toFixed(2));
      proteinState.links[index].setAttribute("y1", prevY.toFixed(2));
      proteinState.links[index].setAttribute("x2", x.toFixed(2));
      proteinState.links[index].setAttribute("y2", y.toFixed(2));
      proteinState.links[index].setAttribute("opacity", mutated || proteinState.mutatedIndex === index - 1 ? "0.98" : `${0.52 + (depth * 0.34)}`);
      proteinState.links[index].setAttribute("stroke-width", `${mutated || proteinState.mutatedIndex === index - 1 ? 8 : 4.5 + (depth * 2.4)}`);
      proteinState.links[index].setAttribute("stroke", mutated || proteinState.mutatedIndex === index - 1 ? "rgba(74, 222, 128, 0.92)" : "url(#proteinLink)");
    });
  };

  const animateFold = () => {
    proteinState.time = performance.now();
    proteinState.fold += (proteinState.targetFold - proteinState.fold) * 0.055;
    renderProtein();
    requestAnimationFrame(animateFold);
  };

  nodeLayer.addEventListener("pointerover", (event) => {
    const node = event.target.closest(".protein-node");
    if (!node) {
      return;
    }

    proteinState.hoverIndex = Number(node.dataset.index);
    proteinInfo.textContent = `${codonMap[proteinState.codons[proteinState.hoverIndex]] || "Mut"} is highlighted in the folded structure.`;
  });

  nodeLayer.addEventListener("pointerout", () => {
    proteinState.hoverIndex = -1;
    proteinInfo.textContent = "The translated peptide folds into a compact 3D-like structure.";
  });

  nodeLayer.addEventListener("click", (event) => {
    const node = event.target.closest(".protein-node");
    if (!node) {
      return;
    }

    const index = Number(node.dataset.index);
    proteinState.hoverIndex = proteinState.hoverIndex === index ? -1 : index;
    proteinInfo.textContent = proteinState.hoverIndex >= 0
      ? `${codonMap[proteinState.codons[proteinState.hoverIndex]] || "Mut"} is selected in the folded chain.`
      : "The translated peptide folds into a compact 3D-like structure.";
  });

  applyMutation.addEventListener("click", () => {
    const index = Number(mutationCodon.value);
    const nextCodon = mutationTarget.value;
    proteinState.codons[index] = nextCodon;
    proteinState.mutatedIndex = index;
    proteinInfo.textContent = `Mutation applied at codon ${index + 1}: ${originalCodons[index]} -> ${nextCodon}, amino acid ${codonMap[originalCodons[index]]} -> ${codonMap[nextCodon] || "Mut"}.`;
    renderProtein();
  });

  resetMutation.addEventListener("click", () => {
    proteinState.codons = [...originalCodons];
    proteinState.mutatedIndex = -1;
    proteinState.hoverIndex = -1;
    mutationCodon.value = "0";
    mutationTarget.value = "AUG";
    proteinInfo.textContent = "The translated peptide folds into a compact 3D-like structure.";
    renderProtein();
  });

  navigateWithFeedback(proteinNext, "mutation.html", {
    delay: 380,
    scale: 1.03,
    className: "is-transitioning",
  });

  requestAnimationFrame(animateFold);
};

const setupMutationPage = () => {
  const baseIndexSelect = document.getElementById("mutationBaseIndex");
  const baseValueSelect = document.getElementById("mutationBaseValue");
  const applyButton = document.getElementById("applyBaseMutation");
  const resetButton = document.getElementById("resetBaseMutation");
  const summary = document.getElementById("mutationSummary");
  const originalDna = document.getElementById("originalDna");
  const originalMrna = document.getElementById("originalMrna");
  const originalProtein = document.getElementById("originalProtein");
  const mutatedDna = document.getElementById("mutatedDna");
  const mutatedMrna = document.getElementById("mutatedMrna");
  const mutatedProtein = document.getElementById("mutatedProtein");

  if (
    !baseIndexSelect || !baseValueSelect || !applyButton || !resetButton || !summary
    || !originalDna || !originalMrna || !originalProtein || !mutatedDna || !mutatedMrna || !mutatedProtein
  ) {
    return;
  }

  const originalDnaCodons = ["ATG", "GCT", "TTT", "GGA", "CAA", "TAC", "ACC", "GTG"];
  const codonMap = {
    AUG: "Met",
    GCU: "Ala",
    UUU: "Phe",
    GGA: "Gly",
    CAA: "Gln",
    UAC: "Tyr",
    ACC: "Thr",
    GUG: "Val",
    UGA: "Stop",
    GUG: "Val",
  };

  const originalDnaSequence = originalDnaCodons.join("");
  const mutationState = {
    dna: originalDnaSequence,
    changedBaseIndex: -1,
  };

  for (let index = 0; index < originalDnaSequence.length; index += 1) {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `Base ${index + 1} (${originalDnaSequence[index]})`;
    baseIndexSelect.appendChild(option);
  }

  const splitCodons = (sequence) => sequence.match(/.{1,3}/g) || [];
  const dnaToMrna = (sequence) => sequence.replaceAll("T", "U");
  const codonsToAmino = (codons) => codons.map((codon) => codonMap[codon] || "Mut");

  const renderSequence = (container, sequence, changedIndex, changedCodonIndex) => {
    container.innerHTML = "";
    const codons = splitCodons(sequence);

    codons.forEach((codon, codonIndex) => {
      const codonEl = document.createElement("span");
      codonEl.className = "mutation-codon";

      if (codonIndex === changedCodonIndex && changedIndex >= 0) {
        codonEl.classList.add("is-changed-codon");
      }

      codon.split("").forEach((base, baseIndex) => {
        const baseEl = document.createElement("span");
        baseEl.className = "mutation-base";
        baseEl.textContent = base;

        if ((codonIndex * 3) + baseIndex === changedIndex) {
          baseEl.classList.add("is-changed-base");
        }

        codonEl.appendChild(baseEl);
      });

      container.appendChild(codonEl);
    });
  };

  const renderProteinChain = (container, aminoAcids, changedCodonIndex) => {
    container.innerHTML = "";

    aminoAcids.forEach((amino, index) => {
      const aminoEl = document.createElement("span");
      aminoEl.className = "mutation-amino";
      aminoEl.textContent = amino;

      if (index === changedCodonIndex && changedCodonIndex >= 0) {
        aminoEl.classList.add("is-changed-amino");
      }

      container.appendChild(aminoEl);
    });
  };

  const renderMutationView = () => {
    const originalMrnaSequence = dnaToMrna(originalDnaSequence);
    const mutatedMrnaSequence = dnaToMrna(mutationState.dna);
    const originalMrnaCodons = splitCodons(originalMrnaSequence);
    const mutatedMrnaCodons = splitCodons(mutatedMrnaSequence);
    const originalAmino = codonsToAmino(originalMrnaCodons);
    const mutatedAmino = codonsToAmino(mutatedMrnaCodons);
    const changedCodonIndex = mutationState.changedBaseIndex >= 0 ? Math.floor(mutationState.changedBaseIndex / 3) : -1;

    renderSequence(originalDna, originalDnaSequence, -1, -1);
    renderSequence(mutatedDna, mutationState.dna, mutationState.changedBaseIndex, changedCodonIndex);
    renderSequence(originalMrna, originalMrnaSequence, -1, -1);
    renderSequence(mutatedMrna, mutatedMrnaSequence, mutationState.changedBaseIndex, changedCodonIndex);
    renderProteinChain(originalProtein, originalAmino, -1);
    renderProteinChain(mutatedProtein, mutatedAmino, changedCodonIndex);

    if (mutationState.changedBaseIndex < 0) {
      summary.textContent = "Select one base to compare the original and mutated pathways.";
      return;
    }

    summary.textContent = `Base ${mutationState.changedBaseIndex + 1} changed from ${originalDnaSequence[mutationState.changedBaseIndex]} to ${mutationState.dna[mutationState.changedBaseIndex]}, affecting codon ${changedCodonIndex + 1} and amino acid ${originalAmino[changedCodonIndex]} -> ${mutatedAmino[changedCodonIndex]}.`;
  };

  applyButton.addEventListener("click", () => {
    const index = Number(baseIndexSelect.value);
    const nextBase = baseValueSelect.value;
    const dnaArray = originalDnaSequence.split("");
    dnaArray[index] = nextBase;
    mutationState.dna = dnaArray.join("");
    mutationState.changedBaseIndex = index;
    renderMutationView();
  });

  resetButton.addEventListener("click", () => {
    mutationState.dna = originalDnaSequence;
    mutationState.changedBaseIndex = -1;
    baseIndexSelect.value = "0";
    baseValueSelect.value = "A";
    renderMutationView();
  });

  renderMutationView();
};

setupSplashPage();
setupHomePage();
setupCellPage();
setupNucleusPage();
setupChromosomePage();
renderDnaModel();
setupTranscriptionPage();
setupTranslationPage();
setupProteinPage();
setupMutationPage();
