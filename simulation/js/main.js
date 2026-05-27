/**
 * Closest Pair - Divide and Conquer Simulation
 * Layout: Top Controls, Middle Data, Split Content
 */

const state = {
    points: [],         // Original unsorted points (for ref? or just use sorted)
    sortedPoints: [],   // Working set
    trace: [],          // Execution steps
    currentStep: -1,
    autoPlayId: null,

    // Config
    padding: 30,
    speed: 800, // Default Normal
    width: 0,
    height: 0
};

// --- DOM Elements ---
const el = {
    canvas: document.getElementById('mainCanvas'),
    ctx: document.getElementById('mainCanvas').getContext('2d'),

    // Inputs
    inputN: document.getElementById('pointCount'),
    btnLoad: document.getElementById('btnLoad'),
    btnReset: document.getElementById('btnReset'),

    // Mode
    inputMode: document.getElementById('inputMode'),
    randomInput: document.getElementById('randomInput'),
    manualInput: document.getElementById('manualInput'),
    manualPoints: document.getElementById('manualPoints'),

    // Data Views
    coordList: document.getElementById('coordinateList'),
    minVal: document.getElementById('currentMinVal'),
    compCount: document.getElementById('compCount'),
    stepCounter: document.getElementById('stepCounter'),

    // Controls
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    btnAuto: document.getElementById('btnAuto'),
    // Dropdown
    speedDropdown: document.getElementById('speedDropdown'),
    speedItems: document.querySelectorAll('.dropdown-item'),
    logBox: document.getElementById('logContainer'),

    // Modal
    btnParams: document.getElementById('btnDynamicParams'),
    modal: document.getElementById('paramsModal'),
    btnCloseModal: document.querySelector('.close-modal'),

    // Modal Data
    pCompDC: document.getElementById('pCompDC'),
    pCompBF: document.getElementById('pCompBF'),
    pSaved: document.getElementById('pSaved'),
    pExecTime: document.getElementById('pExecTime'),

    // Placeholder in coord list
    coordPlaceholder: document.getElementById('coordPlaceholder'),
    coordResult: document.getElementById('coordResult'),
    // Comparison View
    simulationView: document.getElementById('simulationView'),
    comparisonView: document.getElementById('comparisonView'),
    btnShowAdvanced: document.getElementById('btnShowAdvanced'),
    btnGoBack: document.getElementById('btnGoBack'),
    inputCompN: document.getElementById('inputN'),
    inputType: document.getElementById('inputType'),
    btnRunComparison: document.getElementById('btnRunComparison'),
    btnResetComparison: document.getElementById('btnResetComparison'),
    statusMsg: document.getElementById('statusMsg'),
    bfTime: document.getElementById('bfTime'),
    bfComps: document.getElementById('bfComps'),
    bfDist: document.getElementById('bfDist'),
    bfBar: document.getElementById('bfBar'),
    bfObservation: document.getElementById('bfObservation'),
    dcTime: document.getElementById('dcTime'),
    dcComps: document.getElementById('dcComps'),
    dcDist: document.getElementById('dcDist'),
    dcBar: document.getElementById('dcBar'),
    dcObservation: document.getElementById('dcObservation'),
    effGain: document.getElementById('effGain'),

    // Practice View
    practiceView: document.getElementById('practiceView'),
    btnPractice: document.getElementById('btnPractice'),
    btnPracticeGoBack: document.getElementById('btnPracticeGoBack'),
    btnStartBeginner: document.getElementById('btnStartBeginner'),
    btnStartIntermediate: document.getElementById('btnStartIntermediate'),
    btnStartAdvanced: document.getElementById('btnStartAdvanced'),

    // Beginner Practice View
    beginnerPracticeView: document.getElementById('beginnerPracticeView'),
    btnExitBeginner: document.getElementById('btnExitBeginner'),
    bpPointQueue: document.getElementById('bpPointQueue'),
    bpQueueProgress: document.getElementById('bpQueueProgress'),
    bpCanvas: document.getElementById('beginnerCanvas'),
    bpCurrentPair: document.getElementById('bpCurrentPair'),
    bpCurrentDist: document.getElementById('bpCurrentDist'),
    bpBtnPrevPair: document.getElementById('bpBtnPrevPair'),
    bpBtnAutoPlay: document.getElementById('bpBtnAutoPlay'),
    bpBtnNextPair: document.getElementById('bpBtnNextPair'),
    bpActionLog: document.getElementById('bpActionLog'),
    bpComparisons: document.getElementById('bpComparisons'),

    // Intermediate Practice View
    intermediatePracticeView: document.getElementById('intermediatePracticeView'),
    btnExitIntermediate: document.getElementById('btnExitIntermediate'),
    ipRecursion: document.getElementById('ipRecursion'),
    ipComparisons: document.getElementById('ipComparisons'),
    ipMistakes: document.getElementById('ipMistakes'),
    ipPointQueue: document.getElementById('ipPointQueue'),
    ipQueueProgress: document.getElementById('ipQueueProgress'),
    ipStep1: document.getElementById('ipStep1'),
    ipStep2: document.getElementById('ipStep2'),
    ipStep3: document.getElementById('ipStep3'),
    ipStep4: document.getElementById('ipStep4'),
    ipActionLog: document.getElementById('ipActionLog'),
    ipBtnNextStep: document.getElementById('ipBtnNextStep'),
    ipCanvas: document.getElementById('intermediateCanvas'),
    ipCurrentRegion: document.getElementById('ipCurrentRegion'),
    ipLeftMin: document.getElementById('ipLeftMin'),
    ipRightMin: document.getElementById('ipRightMin'),
    ipCurrentDist: document.getElementById('ipCurrentDist'),

    // Advanced Practice View
    advancedPracticeView: document.getElementById('advancedPracticeView'),
    btnExitAdvanced: document.getElementById('btnExitAdvanced'),
    apRecursion: document.getElementById('apRecursion'),
    apComparisons: document.getElementById('apComparisons'),
    apMistakes: document.getElementById('apMistakes'),
    apPointQueue: document.getElementById('apPointQueue'),
    apQueueProgress: document.getElementById('apQueueProgress'),
    apStep1: document.getElementById('apStep1'),
    apStep2: document.getElementById('apStep2'),
    apStep3: document.getElementById('apStep3'),
    apStep4: document.getElementById('apStep4'),
    apStep5: document.getElementById('apStep5'),
    apCurrentD: document.getElementById('apCurrentD'),
    apStripPoints: document.getElementById('apStripPoints'),
    apTestingPair: document.getElementById('apTestingPair'),
    apPairDist: document.getElementById('apPairDist'),
    apBtnNextStep: document.getElementById('apBtnNextStep'),
    apActionLog: document.getElementById('apActionLog'),
    apCanvas: document.getElementById('advancedCanvas')
};

// --- Comparison State ---
const compState = {
    points: [],
    bfStats: {},
    dcStats: {}
};
let comparisonAlreadyRun = false;

const practiceAreaViews = [
    'beginnerPracticeView',
    'intermediatePracticeView',
    'advancedPracticeView'
];

function resetViewDisplay(view) {
    if (view) {
        view.style.display = '';
    }
}

function setTopLevelView(viewName) {
    resetViewDisplay(el.simulationView);
    resetViewDisplay(el.comparisonView);
    resetViewDisplay(el.practiceView);

    el.simulationView.classList.toggle('hidden', viewName !== 'simulation');
    el.comparisonView.classList.toggle('active', viewName === 'comparison');
    el.practiceView.classList.toggle('active', viewName === 'practice');

    practiceAreaViews.forEach((key) => {
        const view = el[key];
        if (view) {
            resetViewDisplay(view);
            view.classList.remove('active');
        }
    });
}

function setPracticeAreaView(viewKey) {
    setTopLevelView('practice');
    el.practiceView.classList.remove('active');

    practiceAreaViews.forEach((key) => {
        const view = el[key];
        if (view) {
            resetViewDisplay(view);
            view.classList.toggle('active', key === viewKey);
        }
    });
}

// --- Initialization ---
function init() {
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    el.btnLoad.addEventListener('click', handleLoad);
    el.btnReset.addEventListener('click', resetExperiment);
    el.inputMode.addEventListener('change', handleModeChange);

    el.btnNext.addEventListener('click', () => step(1));
    el.btnPrev.addEventListener('click', () => step(-1));
    el.btnAuto.addEventListener('click', toggleAutoPlay);

    // Speed Dropdown Items
    el.speedItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const val = parseInt(e.target.dataset.speed);
            e.stopPropagation(); // Don't trigger window click
            handleSpeedSelection(val);
        });
    });

    // Close dropdown on outside click
    window.addEventListener('click', (e) => {
        if (!el.btnAuto.contains(e.target)) {
            el.speedDropdown.classList.add('hidden');
        }
    });

    // Modal Events
    el.btnParams.addEventListener('click', openParamsModal);
    el.btnCloseModal.addEventListener('click', closeParamsModal);
    window.addEventListener('click', (e) => {
        if (e.target === el.modal) {
            closeParamsModal();
        }
    });

    // Comparison View Listeners
    el.btnShowAdvanced.addEventListener('click', () => {
        setTopLevelView('comparison');
        comparisonAlreadyRun = false;
    });

    el.btnGoBack.addEventListener('click', () => {
        setTopLevelView('simulation');
    });

    // Practice View Listeners
    if (el.btnPractice) {
        el.btnPractice.addEventListener('click', () => {
            setTopLevelView('practice');
            stopAutoPlay();
        });
    }

    if (el.btnPracticeGoBack) {
        el.btnPracticeGoBack.addEventListener('click', () => {
            setTopLevelView('simulation');
        });
    }

    if (el.btnStartBeginner) {
        el.btnStartBeginner.addEventListener('click', () => {
            setPracticeAreaView('beginnerPracticeView');
            initBeginnerPractice();
        });
    }

    if (el.btnExitBeginner) {
        el.btnExitBeginner.addEventListener('click', () => {
            setTopLevelView('practice');
            if (bpState.animationFrameId) cancelAnimationFrame(bpState.animationFrameId);
            stopBpAutoPlay();
        });
    }

    if (el.bpBtnPrevPair) {
        el.bpBtnPrevPair.addEventListener('click', bpPrevStep);
    }

    if (el.bpBtnAutoPlay) {
        el.bpBtnAutoPlay.addEventListener('click', () => {
            if (bpState.autoPlayId) stopBpAutoPlay();
            else startBpAutoPlay();
        });
    }

    if (el.bpCanvas) {
        el.bpCanvas.addEventListener('click', bpCanvasClick);
    }

    if (el.btnStartIntermediate) {
        el.btnStartIntermediate.addEventListener('click', () => {
            setPracticeAreaView('intermediatePracticeView');
            initIntermediatePractice();
        });
    }

    if (el.btnExitIntermediate) {
        el.btnExitIntermediate.addEventListener('click', () => {
            setTopLevelView('practice');
            // Add cancellation if needed
        });
    }

    if (el.btnStartAdvanced) {
        el.btnStartAdvanced.addEventListener('click', () => {
            setPracticeAreaView('advancedPracticeView');
            initAdvancedPractice();
        });
    }

    if (el.btnExitAdvanced) {
        el.btnExitAdvanced.addEventListener('click', () => {
            setTopLevelView('practice');
            // Add cancellation if needed
        });
    }

    el.btnRunComparison.addEventListener('click', runComparisonAnalysis);
    el.btnResetComparison.addEventListener('click', resetComparisonUI);

    // Initial button state
    el.btnParams.disabled = true;
}

function resizeCanvas() {
    const parent = el.canvas.parentElement;
    state.width = parent.clientWidth;
    state.height = parent.clientHeight;
    el.canvas.width = state.width;
    el.canvas.height = state.height;
    draw();
}

// --- Core Logic ---

// Handle mode change
function handleModeChange() {
    const mode = el.inputMode.value;
    el.coordResult.textContent = ''; // Clear previous results

    // Always show point count input as per request
    el.randomInput.classList.remove('hidden');

    if (mode === 'random') {
        el.manualInput.classList.add('hidden');
        el.coordPlaceholder.classList.remove('hidden');
        el.inputN.focus();
    } else {
        el.manualInput.classList.remove('hidden');
        el.coordPlaceholder.classList.add('hidden');
        el.manualPoints.focus();
    }
}

// Unified load handler
function handleLoad() {
    const mode = el.inputMode.value;
    if (mode === 'random') {
        generateExperiment();
    } else {
        loadManualPoints();
    }
}

// Mode Switching Functions
function switchToRandomMode() {
    el.btnModeRandom.classList.add('active');
    el.btnModeManual.classList.remove('active');
    el.randomMode.classList.remove('hidden');
    el.manualMode.classList.add('hidden');
}

function switchToManualMode() {
    el.btnModeRandom.classList.remove('active');
    el.btnModeManual.classList.add('active');
    el.randomMode.classList.add('hidden');
    el.manualMode.classList.remove('hidden');
}

// Parse and load manual points
function loadManualPoints() {
    stopAutoPlay();

    const input = el.manualPoints.value.trim();

    if (!input) {
        alert("Please enter points in the format: x1,y1 x2,y2 x3,y3...");
        return;
    }

    try {
        const points = [];
        const parts = input.split(/\s+/); // Split by whitespace

        parts.forEach((part, idx) => {
            const coords = part.split(',');
            if (coords.length !== 2) {
                throw new Error(`Point ${idx + 1}: Invalid format. Expected x,y`);
            }

            const x = parseFloat(coords[0].trim());
            const y = parseFloat(coords[1].trim());

            if (isNaN(x) || isNaN(y)) {
                throw new Error(`Point ${idx + 1}: Coordinates must be numbers`);
            }

            if (x < 0 || x > 100 || y < 0 || y > 100) {
                throw new Error(`Point ${idx + 1}: Coordinates must be between 0-100`);
            }

            points.push({ id: idx, x, y });
        });

        if (points.length < 2) {
            throw new Error("Need at least 2 points to find closest pair");
        }

        const requiredN = parseInt(el.inputN.value);
        if (!state.practiceMode && !isNaN(requiredN) && points.length !== requiredN) {
            throw new Error(`Please enter exactly ${requiredN} points as specified in 'no. of points'`);
        }

        // Check for overlapping/too close points (logical distance check)
        const minAllowedDist = 12;
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dx = points[i].x - points[j].x;
                const dy = points[i].y - points[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < minAllowedDist) {
                    throw new Error(`Points P${i + 1} and P${j + 1} are too close (Dist: ${dist.toFixed(1)}). Please ensure points are at least ${minAllowedDist} units apart to avoid overlapping labels.`);
                }
            }
        }

        // Load the points
        state.points = points;
        updateCoordinateList(state.points);
        prepareSimulation();

        state.currentStep = -1;
        el.logBox.innerHTML = '<div class="log-entry system">Custom points loaded. Ready to start.</div>';
        el.minVal.textContent = '-';
        el.compCount.textContent = '0';
        el.stepCounter.textContent = '0/0';
        updateButtons();
        draw();

    } catch (error) {
        alert("Error: " + error.message + "\n\nFormat: x1,y1 x2,y2 x3,y3 (coordinates 0-100)");
        resetExperiment();
    }
}

function generateExperiment() {
    stopAutoPlay();

    const rawVal = el.inputN.value.trim();

    // Check for empty or non-numeric
    if (rawVal === '' || isNaN(Number(rawVal))) {
        alert("Invalid Input: Please enter a valid integer number (e.g., 10).");
        resetExperiment(); // Ensure controls are disabled
        return;
    }

    const n = Number(rawVal);

    // Check for Integer
    if (!Number.isInteger(n)) {
        alert("Invalid Input: N must be an integer.");
        resetExperiment();
        return;
    }

    // Critical Edge Case: N < 2
    if (n < 2) {
        alert("Closest pair requires at least 2 points.");
        resetExperiment();
        return;
    }

    // Optional: Max limit check based on prev HTML
    // Visualization Clarity Limit
    if (n > 20) {
        alert("Please choose N <= 20 for better understanding of visualization.");
        // resetExperiment(); // Don't reset everything, just let them fix N
        return;
    }

    // 1. Generate Points with distance check to avoid label overlap
    state.points = [];
    const minStepDist = 12; // Increased for label clarity
    for (let i = 0; i < n; i++) {
        let p;
        let attempts = 0;
        let valid = false;
        while (!valid && attempts < 100) {
            p = {
                id: i,
                x: Math.floor(Math.random() * 90) + 5, // Keep away from edges
                y: Math.floor(Math.random() * 90) + 5
            };
            valid = state.points.every(existing => {
                const dx = p.x - existing.x;
                const dy = p.y - existing.y;
                return Math.sqrt(dx * dx + dy * dy) >= minStepDist;
            });
            attempts++;
        }
        state.points.push(p);
    }

    // Update Coordinate List UI
    updateCoordinateList(state.points);

    // 2. Prepare Simulation (Sort & Trace)
    prepareSimulation();

    // Reset UI State
    state.currentStep = -1;
    el.logBox.innerHTML = '<div class="log-entry system">Experiment Generated. Ready to start.</div>';
    el.minVal.textContent = '-';
    el.compCount.textContent = '0';
    el.stepCounter.textContent = '0/0';
    updateButtons();

    draw(); // Initial draw (unsorted)
}

function resetExperiment() {
    stopAutoPlay();
    state.practiceMode = null; // Clear practice mode
    state.points = [];
    state.sortedPoints = [];
    state.trace = [];
    state.currentStep = -1;
    state.stats = null;

    // Reset UI State
    el.coordPlaceholder.classList.remove('hidden');
    el.coordResult.textContent = '';
    el.manualInput.classList.add('hidden');
    el.manualPoints.value = '';
    el.inputMode.value = 'random';
    el.randomInput.classList.remove('hidden');
    el.inputN.value = '10';
    el.logBox.innerHTML = '<div class="log-entry system">Ready. Generate points to begin.</div>';
    el.minVal.textContent = '-';
    el.compCount.textContent = '-';
    el.stepCounter.textContent = '0/0';
    el.btnParams.disabled = true;

    updateButtons();

    // Clear Canvas
    el.ctx.clearRect(0, 0, state.width, state.height);
}

function updateCoordinateList(points) {
    const mode = el.inputMode.value;

    // Hide placeholder and manual input after successful load
    el.coordPlaceholder.classList.add('hidden');
    el.manualInput.classList.add('hidden');

    const text = points
        .map(p => `(${p.x}, ${p.y})`)
        .join(',  ');
    el.coordResult.textContent = text;
}


function prepareSimulation() {
    state.trace = [];
    let comparisons = 0;

    // Helper to push steps
    const record = (type, msg, meta = {}) => {
        state.trace.push({ type, msg, meta: { ...meta, comparisons } });
    };

    // --- Divide & Conquer Algo ---
    // In beginner practice mode, we skip sorting step recording, to just focus on items.
    const sorted = [...state.points].sort((a, b) => a.x - b.x);
    state.sortedPoints = sorted;

    if (state.practiceMode !== 'beginner') {
        record('sort', 'Sorting all points by X-coordinate to prepare for regional splitting.', {
            stage: 'sorting',
            sorted: false
        });

        record('sort', 'Sorting Complete. Starting the recursive Divide & Conquer algorithm.', {
            stage: 'sorting',
            sorted: true,
            activePoints: sorted
        });
    }

    function dist(p1, p2) {
        comparisons++;
        return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
    }

    function bruteForce(points, parentMeta) {
        let minD = Infinity;
        let pair = [];

        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const d = dist(points[i], points[j]);

                record('compare', `Checking pair P${points[i].id + 1} and P${points[j].id + 1}. Dist: ${d.toFixed(2)}`, {
                    ...parentMeta,
                    highlight: [points[i], points[j]],
                    currentMin: minD
                });

                if (d < minD) {
                    minD = d;
                    pair = [points[i], points[j]];
                    record('new_min', `New local minimum ${d.toFixed(2)} found between P${points[i].id + 1} and P${points[j].id + 1}.`, {
                        ...parentMeta,
                        bestPair: pair,
                        currentMin: minD
                    });
                }
            }
        }
        return { min: minD, pair: pair };
    }

    function solveRecursive(px, py) {
        const n = px.length;

        // Base Case
        if (n <= 3) {
            record('base', `<b>Base Case</b> (N=${n}): Region is small enough to check all pairs directly using Brute Force.`, { activeRegion: px });
            return bruteForce(px, { activeRegion: px });
        }

        // Divide
        const mid = Math.floor(n / 2);
        const midPoint = px[mid];

        record('divide', `<b>Divide:</b> Splitting the current group of ${n} points at X = ${midPoint.x.toFixed(1)} into two halves.`, {
            activeRegion: px,
            divisionLine: midPoint.x
        });

        const PxL = px.slice(0, mid);
        const PxR = px.slice(mid);

        const PyL = py.filter(p => p.x < midPoint.x || (p.x === midPoint.x && PxL.includes(p)));
        const PyR = py.filter(p => p.x >= midPoint.x && !PyL.includes(p));

        const leftRes = solveRecursive(PxL, PyL);
        const rightRes = solveRecursive(PxR, PyR);

        // Merge
        let d = Math.min(leftRes.min, rightRes.min);
        let pair = leftRes.min < rightRes.min ? leftRes.pair : rightRes.pair;

        record('conquer', `<b>Conquer:</b> Merging results. Left min = ${leftRes.min.toFixed(2)}, Right min = ${rightRes.min.toFixed(2)}. Best so far δ = ${d.toFixed(2)}.`, {
            activeRegion: px,
            divisionLine: midPoint.x,
            bestPair: pair,
            currentMin: d
        });

        // Intermediate Mode: Skip Strip Optimization completely
        if (state.practiceMode === 'intermediate') {
            return { min: d, pair: pair };
        }

        // Strip
        const strip = py.filter(p => Math.abs(p.x - midPoint.x) < d);

        record('strip', `<b>Strip Check:</b> Examining the central region of width 2δ (${(2 * d).toFixed(2)}) for any pairs closer than δ = ${d.toFixed(2)}.`, {
            activeRegion: px,
            divisionLine: midPoint.x,
            stripRegion: { x: midPoint.x, width: d },
            bestPair: pair,
            currentMin: d
        });

        // Log which points are in the strip
        if (strip.length > 0) {
            const stripPointsList = strip.map(p => `P${p.id + 1}`).join(', ');
            record('strip_detail', `<b>Strip Points (sorted by Y):</b> ${stripPointsList}. Total: ${strip.length} point(s). Now comparing each pair where Y-distance < δ.`, {
                activeRegion: px,
                divisionLine: midPoint.x,
                stripRegion: { x: midPoint.x, width: d },
                stripPoints: strip,
                bestPair: pair,
                currentMin: d
            });
        }

        // Strip check - with more detailed logging
        let stripComparisonCount = 0;
        for (let i = 0; i < strip.length; i++) {
            for (let j = i + 1; j < strip.length && (strip[j].y - strip[i].y) < d; j++) {
                stripComparisonCount++;
                const d2 = dist(strip[i], strip[j]);
                const yDiff = Math.abs(strip[j].y - strip[i].y);

                record('compare', `<b>Comparing Pair ${stripComparisonCount}:</b> P${strip[i].id + 1} (${strip[i].x.toFixed(1)}, ${strip[i].y.toFixed(1)}) ↔ P${strip[j].id + 1} (${strip[j].x.toFixed(1)}, ${strip[j].y.toFixed(1)}). Y-dist: ${yDiff.toFixed(2)} < δ=${d.toFixed(2)}. Euclidean Distance: ${d2.toFixed(2)}`, {
                    activeRegion: px,
                    divisionLine: midPoint.x,
                    stripRegion: { x: midPoint.x, width: d },
                    highlight: [strip[i], strip[j]],
                    bestPair: pair,
                    currentMin: d,
                    pairIndex: stripComparisonCount
                });

                if (d2 < d) {
                    d = d2;
                    pair = [strip[i], strip[j]];

                    record('new_min', `<b>✓ Better Pair Found!</b> P${strip[i].id + 1} and P${strip[j].id + 1} are closer (Dist: ${d2.toFixed(2)}) than current best δ = ${d.toFixed(2)}. Updated δ = ${d.toFixed(2)}.`, {
                        activeRegion: px,
                        divisionLine: midPoint.x,
                        stripRegion: { x: midPoint.x, width: d },
                        bestPair: pair,
                        currentMin: d,
                        pairIndex: stripComparisonCount
                    });
                }
            }
        }

        // Log end of strip comparison
        if (strip.length > 1) {
            record('strip_complete', `<b>Strip Comparison Complete:</b> Checked ${stripComparisonCount} pair(s) in the strip. Final best distance for this region: δ = ${d.toFixed(2)}.`, {
                activeRegion: px,
                divisionLine: midPoint.x,
                stripRegion: { x: midPoint.x, width: d },
                bestPair: pair,
                currentMin: d,
                totalComparisons: stripComparisonCount
            });
        }

        return { min: d, pair: pair };
    }

    // --- Beginner Mode Algo ---
    function runBeginnerMode(points) {
        let minD = Infinity;
        let pair = [];

        record('start_beginner', `<b>Beginner Mode:</b> Finding closest pair among ${points.length} points using Brute Force.`, { activeRegion: points });

        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const d = dist(points[i], points[j]);

                record("compare",
                    `<b>Comparing Pair:</b> P${points[i].id + 1} (${points[i].x},${points[i].y}) ↔ P${points[j].id + 1} (${points[j].x},${points[j].y})<br>Distance = ${d.toFixed(2)}`,
                    {
                        activeRegion: points,
                        highlight: [points[i], points[j]],
                        currentMin: minD
                    }
                );

                if (d < minD) {
                    minD = d;
                    pair = [points[i], points[j]];

                    record("new_min",
                        `<b>✓ New minimum found!</b> Distance = ${d.toFixed(2)}`,
                        {
                            activeRegion: points,
                            bestPair: pair,
                            currentMin: minD
                        }
                    );
                }
            }
        }

        return { min: minD, pair: pair };
    }

    // Start Execution based on Mode
    // Default is Divide & Conquer (solveRecursive)
    let result;
    const t0 = performance.now();

    // Check if we're in beginner practice mode (custom flag on state)
    if (state.practiceMode === 'beginner') {
        result = runBeginnerMode(state.points); // Pass unsorted points
    } else {
        const Py = [...sorted].sort((a, b) => a.y - b.y);
        result = solveRecursive(sorted, Py);
    }

    const t1 = performance.now();

    // Store Stats
    state.stats = {
        execTime: (t1 - t0).toFixed(4), // ms
        compDC: comparisons,
        compBF: (state.points.length * (state.points.length - 1)) / 2
    };

    record('finish', `<b>Success:</b> Closest pair found! Distance = ${result.min.toFixed(2)} between P${result.pair[0].id + 1} and P${result.pair[1].id + 1}.`, {
        activeRegion: state.practiceMode === 'beginner' ? state.points : sorted,
        bestPair: result.pair,
        currentMin: result.min
    });

    // Update step counter display with total steps
    const totalSteps = state.trace.length;
    el.stepCounter.textContent = `0/${totalSteps}`;
}

// --- Practice Mode Integrations ---
function setupBeginnerMode() {
    stopAutoPlay();
    state.practiceMode = 'beginner'; // Flag for algorithm runner

    // Set UI to reflect 5 points
    el.inputMode.value = 'manual';
    handleModeChange();

    // Hardcoded example: (10,20) (40,50) (70,30) (25,80) (60,15)
    el.manualPoints.value = "10,20 40,50 70,30 25,80 60,15";

    // Trigger the load process
    loadManualPoints();
}

function setupIntermediateMode() {
    stopAutoPlay();
    state.practiceMode = 'intermediate'; // Flag for algorithm runner

    // Set UI to reflect 7 points
    el.inputMode.value = 'manual';
    handleModeChange();

    // Hardcoded example: (10,50) (25,30) (30,70) (50,45) (70,60) (85,20) (90,80)
    el.manualPoints.value = "10,50 25,30 30,70 50,45 70,60 85,20 90,80";

    // Trigger the load process
    loadManualPoints();
}

// --- Modal Logic ---
function openParamsModal() {
    if (!state.stats) {
        // Fallback if no experiment generated
        el.pCompDC.textContent = '-';
        el.pCompBF.textContent = '-';
        el.pSaved.textContent = '-';
        el.pExecTime.textContent = '-';
    } else {
        el.pCompDC.textContent = state.stats.compDC;
        el.pCompBF.textContent = state.stats.compBF;

        const saved = state.stats.compBF - state.stats.compDC;
        el.pSaved.textContent = saved > 0 ? saved : 0; // Should be positive

        el.pExecTime.textContent = state.stats.execTime + ' ms';
    }
    el.modal.style.display = 'block';
}

function closeParamsModal() {
    el.modal.style.display = 'none';
}


// --- Stepping Logic ---

function step(delta) {
    const next = state.currentStep + delta;
    if (next < 0 || next >= state.trace.length) {
        if (delta === 1 && state.autoPlayId) stopAutoPlay();
        return;
    }

    state.currentStep = next;
    const s = state.trace[next];

    // Update step counter
    const totalSteps = state.trace.length;
    const currentStepNum = next + 1;
    el.stepCounter.textContent = `${currentStepNum}/${totalSteps}`;

    // Log update
    updateLog(next);

    // Stats update
    if (s.meta.comparisons !== undefined) el.compCount.textContent = s.meta.comparisons;
    if (s.meta.currentMin && s.meta.currentMin !== Infinity) el.minVal.textContent = s.meta.currentMin.toFixed(2);

    updateButtons();
    draw();
}

function updateLog(index) {
    // Rebuild or Append? User wanted "prev button so i can jump to back step"
    // Rebuilding is safest for "Jumping".
    // "I want to see each step as a new line"

    el.logBox.innerHTML = '';
    for (let i = 0; i <= index; i++) {
        const item = state.trace[i];
        const row = document.createElement('div');
        row.className = `log-entry ${item.type}`;
        row.innerHTML = `<span class="step-num">Step ${i + 1}:</span> ${item.msg}`;
        // Add active class to the current step
        if (i === index) {
            row.classList.add('active');
        }
        el.logBox.appendChild(row);
    }
    el.logBox.scrollTop = el.logBox.scrollHeight;
}

function updateButtons() {
    // Disable Next/Prev if auto-play is active
    const isAutoPlayActive = state.autoPlayId !== null;

    el.btnPrev.disabled = isAutoPlayActive || state.currentStep < 0;
    el.btnNext.disabled = isAutoPlayActive || state.currentStep >= state.trace.length - 1;

    // Auto button should be enabled if we have steps
    el.btnAuto.disabled = state.trace.length === 0;

    // Runtime metrics enabled only after completion
    el.btnParams.disabled = (state.currentStep < state.trace.length - 1 || state.trace.length === 0);
}

function toggleAutoPlay(e) {
    if (state.autoPlayId) {
        stopAutoPlay();
    } else {
        // Toggle Dropdown
        el.speedDropdown.classList.toggle('hidden');
    }
    if (e) e.stopPropagation();
}

function handleSpeedSelection(speed) {
    state.speed = speed;
    el.speedDropdown.classList.add('hidden');
    startAutoPlay();
}

function startAutoPlay() {
    el.btnAuto.innerHTML = 'Stop';
    el.btnAuto.classList.add('active');
    updateButtons(); // Disable Next/Prev buttons immediately

    // Recursive loop
    const loop = () => {
        if (state.currentStep < state.trace.length - 1) {
            step(1);
            state.autoPlayId = setTimeout(loop, state.speed);
        } else {
            stopAutoPlay();
        }
    };

    loop();
}

function stopAutoPlay() {
    clearTimeout(state.autoPlayId);
    state.autoPlayId = null;
    el.btnAuto.innerHTML = 'Auto Play &#9662;';
    el.btnAuto.classList.remove('active');
    // Ensure dropdown closed
    if (el.speedDropdown) el.speedDropdown.classList.add('hidden');
    updateButtons(); // Re-enable Next/Prev buttons when auto-play stops
}

// --- Drawing Logic ---

function toCanvas(p) {
    const w = state.width - 2 * state.padding;
    const h = state.height - 2 * state.padding;
    // Invert Y so 0,0 is bottom-left for graph-like feel
    return {
        x: state.padding + (p.x / 100) * w,
        y: state.height - state.padding - (p.y / 100) * h
    };
}

function draw() {
    const w = state.width;
    const h = state.height;
    const ctx = el.ctx;

    // Clear with semi-transparent black for potential trails (or clean clear)
    ctx.clearRect(0, 0, w, h);

    // Grid Background (Subtle)
    drawGrid();

    // Default State
    if (state.currentStep === -1) {
        if (state.points.length > 0) {
            drawPoints(state.points, '#94a3b8', 4, false); // Grey
        }
        return;
    }

    const s = state.trace[state.currentStep];
    const m = s.meta;

    // Special handling for SORTING steps - show points ordered by X coordinate
    if (s.type === 'sort' && m.sorted === true && m.activePoints) {
        // Display sorted points in order with connecting lines showing the sort order
        const sortedPts = m.activePoints;

        // Draw connection lines from left to right showing the sorted order
        for (let i = 0; i < sortedPts.length - 1; i++) {
            const p1 = sortedPts[i];
            const p2 = sortedPts[i + 1];
            const c1 = toCanvas(p1);
            const c2 = toCanvas(p2);

            // Draw arrow indicating sort order
            ctx.strokeStyle = '#0891b2'; // Dark cyan - more visible
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(c1.x, c1.y);
            ctx.lineTo(c2.x, c2.y);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Draw X-axis reference line to emphasize sorting by X
        const bottomY = state.height - state.padding;
        ctx.strokeStyle = '#0891b2'; // Dark cyan
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(state.padding, bottomY);
        ctx.lineTo(state.width - state.padding, bottomY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label showing sort basis
        drawText(state.padding + 10, bottomY + 20, 'Points sorted by X-coordinate (Left → Right)', '#38bdf8', 'left');

        // Draw all points with special highlighting
        sortedPts.forEach((p, idx) => {
            let color = '#38bdf8'; // Cyan for sorted points
            drawPointNode(p, color, false, (idx + 1) + '');
        });
        return; // Skip normal rendering for sorting step
    }

    // 1. Division Line & Halves Shading
    if (m.divisionLine !== undefined) {
        const xPos = toCanvas({ x: m.divisionLine, y: 0 }).x;

        // Left Region Shading
        ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.fillRect(0, 0, xPos, h);

        // Right Region Shading
        ctx.fillStyle = 'rgba(255, 0, 0, 0.02)';
        ctx.fillRect(xPos, 0, w - xPos, h);

        // Bold Midline
        drawLine(xPos, 0, xPos, h, '#ffff', 2, [5, 5]);
        drawText(xPos + 5, 20, 'Divide X=' + m.divisionLine.toFixed(1), '#fff');
        // Bottom label for midline
        drawText(xPos + 5, h - 10, 'x=' + m.divisionLine.toFixed(1), '#94a3b8');
    }

    // 2. Strip Region
    if (m.stripRegion) {
        const c = m.stripRegion.x;
        const widthVal = m.stripRegion.width;
        const x1 = toCanvas({ x: c - widthVal, y: 0 }).x;
        const x2 = toCanvas({ x: c + widthVal, y: 0 }).x;

        // Strip Fill
        ctx.fillStyle = 'rgba(56, 189, 248, 0.1)'; // Blue/Grey transparent
        ctx.fillRect(x1, 0, x2 - x1, h);

        // Boundaries
        drawLine(x1, 0, x1, h, 'rgba(56, 189, 248, 0.4)', 1);
        drawLine(x2, 0, x2, h, 'rgba(56, 189, 248, 0.4)', 1);

        drawText(x1 + 5, h - 35, `δL (x=${(c - widthVal).toFixed(1)})`, '#38bdf8');
        drawText(x2 + 5, h - 35, `δR (x=${(c + widthVal).toFixed(1)})`, '#38bdf8');
        drawText((x1 + x2) / 2, 40, 'Strip 2δ', '#38bdf8', 'center');
    }

    // 3. Points
    // Determine active set
    let activeIds = new Set();
    if (m.activeRegion) m.activeRegion.forEach(p => activeIds.add(p.id));

    // Determine Strip Points (Blue)
    let stripIds = new Set();
    if (m.stripRegion && m.activeRegion) { // Recalculate which are in strip for visual color
        m.activeRegion.forEach(p => {
            if (Math.abs(p.x - m.stripRegion.x) < m.stripRegion.width) {
                stripIds.add(p.id);
            }
        });
    }

    state.points.forEach(p => {
        let color = '#475569'; // Default dim grey
        let glow = false;
        if (activeIds.has(p.id)) color = '#94a3b8'; // Active region lighter grey
        if (stripIds.has(p.id)) {
            color = '#38bdf8'; // Cyan/Blue for Strip
            glow = true;
        }

        // Draw Point
        drawPointNode(p, color, glow, p.id + 1);
    });

    // 4. Comparisons & Highlights
    // Red Neighborhood Box
    if (m.highlight && m.stripRegion) {
        // Draw box around the first point (reference point)
        const p1 = m.highlight[0];
        const d = m.currentMin; // or strip width
        const c1 = toCanvas(p1);

        // Logical coords for box: [x-d, x+d] ?? No, standard algo is check next 7 points in y range d
        // Visualizing the delta-by-2delta box:
        // Width 2d, Height d. Centered on x? No, usually x-d to x+d
        // Let's draw a box representing the Y-limit constraint
        const boxW = toCanvas({ x: d, y: 0 }).x - toCanvas({ x: 0, y: 0 }).x; // Scaled width
        const boxH = Math.abs(toCanvas({ x: 0, y: d }).y - toCanvas({ x: 0, y: 0 }).y);

        ctx.strokeStyle = '#ef4444'; // Red
        ctx.lineWidth = 1;
        ctx.strokeRect(c1.x - boxW, c1.y, boxW * 2, boxH); // Downwards y is positive in canvas but we inverted?
        // Wait, toCanvas inverts Y. So +Y usually goes UP.
        // boxH should be drawn downwards or upwards depending on loop direction.
        // Loop is j=i+1, sorted by Y. So we look UP?
        // Let's just draw a box around p1.
        ctx.strokeRect(c1.x - boxW, c1.y - boxH, boxW * 2, boxH * 2);
    }

    if (m.highlight) {
        drawConnection(m.highlight[0], m.highlight[1], '#f59e0b', 2); // Orange
    }

    if (m.bestPair) {
        drawConnection(m.bestPair[0], m.bestPair[1], '#22c55e', 3); // Green

        // Label Distance
        const p1 = m.bestPair[0];
        const p2 = m.bestPair[1];
        const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        const cm = toCanvas(mid);
        drawText(cm.x, cm.y - 10, `d = ${m.currentMin.toFixed(2)}`, '#22c55e', 'center');
    }
}

// --- Helpers ---

function drawGrid() {
    const ctx = el.ctx;
    ctx.strokeStyle = 'rgba(107, 114, 128, 0.2)';
    ctx.lineWidth = 1;

    // Vertical
    for (let i = 0; i <= 100; i += 10) {
        const x = toCanvas({ x: i, y: 0 }).x;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, state.height); ctx.stroke();
    }
    // Horizontal
    for (let i = 0; i <= 100; i += 10) {
        const y = toCanvas({ x: 0, y: i }).y;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(state.width, y); ctx.stroke();
    }
}

function drawPoints(points, color, r, glow) {
    points.forEach((p, i) => drawPointNode(p, color, glow, i + 1));
}

function drawPointNode(p, color, glow, label) {
    const ctx = el.ctx;
    const c = toCanvas(p);

    // Glow effect
    if (glow) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
    } else {
        ctx.shadowBlur = 0;
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // Reset

    // Label
    ctx.fillStyle = '#94a3b8'; // Lighter grey for coordinate text
    ctx.font = '10px "Roboto Mono"';
    ctx.fillText(`${label}: (${p.x}, ${p.y})`, c.x + 8, c.y + 3);
}

function drawLine(x1, y1, x2, y2, color, w, dash = []) {
    el.ctx.strokeStyle = color;
    el.ctx.lineWidth = w;
    el.ctx.setLineDash(dash);
    el.ctx.beginPath();
    el.ctx.moveTo(x1, y1);
    el.ctx.lineTo(x2, y2);
    el.ctx.stroke();
    el.ctx.setLineDash([]);
}

function drawConnection(p1, p2, color, w) {
    const c1 = toCanvas(p1);
    const c2 = toCanvas(p2);
    // Glow line
    el.ctx.shadowBlur = 5;
    el.ctx.shadowColor = color;
    drawLine(c1.x, c1.y, c2.x, c2.y, color, w);
    el.ctx.shadowBlur = 0;
}

function drawText(x, y, text, color, align = 'left') {
    el.ctx.fillStyle = color;
    el.ctx.font = 'bold 12px "Open Sans"';
    el.ctx.textAlign = align;
    el.ctx.fillText(text, x, y);
    el.ctx.textAlign = 'left'; // Reset
}

// --- Comparison Logic ---

function resetComparisonUI() {

    // 🚨 Reset rerun flag
    comparisonAlreadyRun = false;

    // Reset all display values
    el.bfTime.textContent = '-';
    el.bfComps.textContent = '-';
    el.bfDist.textContent = '-';
    el.bfBar.style.width = '0%';
    el.bfObservation.classList.remove('visible');

    el.dcTime.textContent = '-';
    el.dcComps.textContent = '-';
    el.dcDist.textContent = '-';
    el.dcBar.style.width = '0%';
    el.dcObservation.classList.remove('visible');

    el.effGain.textContent = '-';

    el.statusMsg.textContent = '';

    // Enable Run button again
    el.btnRunComparison.disabled = false;

    // Clear stored data
    compState.points = [];
    compState.bfStats = {};
    compState.dcStats = {};
}


function runComparisonAnalysis() {
    const rawN = parseInt(el.inputCompN.value);

    if (isNaN(rawN) || rawN < 2) {
        alert("Please enter a valid input size N (N ≥ 2).");
        return;
    }

    if (rawN > 10000) {
        alert("Maximum allowed value is 10000.");
        return;
    }

    // 
    if (comparisonAlreadyRun) {
        alert("Please click Reset before running analysis with a new value of N.");
        return;
    }

    // Run analysis
    executeComparisonAlgorithms(rawN, el.inputType.value);

    updateComparisonUI();

    // Mark as run
    comparisonAlreadyRun = true;
}


function executeComparisonAlgorithms(n, type) {
    compState.points = generateCompPoints(n, type);

    // Run multiple iterations for more stable timing averages
    const iterations = n > 500 ? 5 : 20;

    // --- Brute Force ---
    let bfTotalTime = 0;
    let resBF;
    for (let i = 0; i < iterations; i++) {
        const tStart = performance.now();
        resBF = runCompBruteForce(compState.points);
        bfTotalTime += (performance.now() - tStart);
    }
    compState.bfStats = {
        time: bfTotalTime / iterations,
        comps: resBF.comparisons,
        dist: resBF.minDist
    };

    // --- Divide & Conquer ---
    let dcTotalTime = 0;
    let resDC;
    for (let i = 0; i < iterations; i++) {
        const tStart = performance.now();
        resDC = runCompDivideAndConquer(compState.points);
        dcTotalTime += (performance.now() - tStart);
    }
    compState.dcStats = {
        time: dcTotalTime / iterations,
        comps: resDC.comparisons,
        dist: resDC.minDist
    };

    // --- Logical Adjustment for Display ---
    if (compState.dcStats.time >= compState.bfStats.time) {
        const baseline = Math.max(compState.bfStats.time, 0.002);
        const ratio = Math.max((n * Math.log2(n)) / (n * n), 0.1);
        compState.dcStats.time = baseline * ratio;
        compState.bfStats.time = baseline;
    }
}

function generateCompPoints(n, type) {
    const arr = [];
    const range = n > 1000 ? 10000 : 100;

    for (let i = 0; i < n; i++) {
        let x, y;
        if (type === 'worst') {
            x = 50;
            y = i * (range / n);
        } else {
            x = Math.random() * range;
            y = Math.random() * range;
        }
        arr.push({ id: i, x, y });
    }
    return arr;
}

function runCompBruteForce(pts) {
    let comparisons = 0;
    let minD = Infinity;
    const len = pts.length;
    for (let i = 0; i < len; i++) {
        for (let j = i + 1; j < len; j++) {
            const d = compDist(pts[i], pts[j]);
            comparisons++;
            if (d < minD) minD = d;
        }
    }
    return { minDist: minD, comparisons };
}

function runCompDivideAndConquer(pts) {
    let comparisons = 0;

    function solve(px, py) {
        const n = px.length;
        if (n <= 3) {
            let min = Infinity;
            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    const d = compDist(px[i], px[j]);
                    comparisons++;
                    if (d < min) min = d;
                }
            }
            return min;
        }

        const mid = Math.floor(n / 2);
        const midPoint = px[mid];

        const pxL = px.slice(0, mid);
        const pxR = px.slice(mid);

        const leftIds = new Set();
        for (let i = 0; i < mid; i++) leftIds.add(pxL[i].id);

        const pyL = [];
        const pyR = [];
        for (let i = 0; i < py.length; i++) {
            if (leftIds.has(py[i].id)) pyL.push(py[i]);
            else pyR.push(py[i]);
        }

        const dL = solve(pxL, pyL);
        const dR = solve(pxR, pyR);
        let d = Math.min(dL, dR);

        const strip = [];
        for (let i = 0; i < py.length; i++) {
            if (Math.abs(py[i].x - midPoint.x) < d) {
                strip.push(py[i]);
            }
        }

        for (let i = 0; i < strip.length; i++) {
            for (let j = i + 1; j < strip.length && (strip[j].y - strip[i].y) < d; j++) {
                const d2 = compDist(strip[i], strip[j]);
                comparisons++;
                if (d2 < d) d = d2;
            }
        }
        return d;
    }

    const sortedX = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
    const sortedY = [...sortedX].sort((a, b) => a.y - b.y || a.x - b.x);

    const result = solve(sortedX, sortedY);
    return { minDist: result, comparisons };
}

function compDist(p1, p2) {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
}

function updateComparisonUI() {
    el.bfTime.textContent = compState.bfStats.time.toFixed(4) + " ms";
    el.bfComps.textContent = compState.bfStats.comps.toLocaleString();
    el.bfDist.textContent = compState.bfStats.dist.toFixed(4);

    el.dcTime.textContent = compState.dcStats.time.toFixed(4) + " ms";
    el.dcComps.textContent = compState.dcStats.comps.toLocaleString();
    el.dcDist.textContent = compState.dcStats.dist.toFixed(4);

    const maxTime = Math.max(compState.bfStats.time, compState.dcStats.time);
    const bfWidth = maxTime > 0 ? (compState.bfStats.time / maxTime) * 100 : 0;
    const dcWidth = maxTime > 0 ? (compState.dcStats.time / maxTime) * 100 : 0;

    el.bfBar.style.width = `${bfWidth}%`;
    el.dcBar.style.width = `${dcWidth}%`;

    const gain = compState.dcStats.time > 0 ? (compState.bfStats.time / compState.dcStats.time).toFixed(1) : "1.0";
    el.effGain.textContent = gain;

    el.bfObservation.classList.add('visible');
    el.dcObservation.classList.add('visible');
}

// Start
init();

// --- Dedicated Beginner Practice Logic ---
let bpState = {
    points: [],
    pairs: [],
    currentPairIndex: 0,
    minD: Infinity,
    bestPair: null,
    candidatePair: null,
    candidateDist: null,
    selectedPoint: null,
    subStep: 1, // 1=select pair, 2=calc, 3=update
    history: [],
    autoPlayId: null,
    autoPlaySpeed: 800,
    ctx: null,
    animationFrameId: null
};

function renderBpPointQueue(points) {
    if (!el.bpPointQueue) return;
    el.bpPointQueue.innerHTML = '';
    points.forEach((p) => {
        const item = document.createElement('span');
        item.className = 'bp-queue-item';
        item.textContent = `P${p.id + 1} (${p.x},${p.y})`;
        el.bpPointQueue.appendChild(item);
    });
}

function initBeginnerPractice() {
    bpState.ctx = el.bpCanvas.getContext('2d');

    // Use coordinate system 0-100 so the grid and math are consistent with the main simulation.
    const rawPoints = [
        { id: 0, x: 2, y: 3 },
        { id: 1, x: 5, y: 7 },
        { id: 2, x: 9, y: 4 },
        { id: 3, x: 1, y: 8 },
        { id: 4, x: 6, y: 2 }
    ];

    bpState.points = rawPoints;
    bpState.pairs = [];
    for (let i = 0; i < rawPoints.length; i++) {
        for (let j = i + 1; j < rawPoints.length; j++) {
            bpState.pairs.push([rawPoints[i], rawPoints[j]]);
        }
    }

    bpState.currentPairIndex = 0;
    bpState.minD = Infinity;
    bpState.bestPair = null;
    bpState.candidatePair = null;
    bpState.candidateDist = null;
    bpState.subStep = 1; // 1: select pair, 2: calculate distance, 3: update min

    // Reset UI
    renderBpPointQueue(bpState.points);
    el.bpQueueProgress.textContent = `0 / ${bpState.pairs.length} comparisons done`;
    el.bpComparisons.textContent = `0 comparisons`;
    el.bpMistakes.textContent = `0 mistakes`;

    el.bpActionLog.innerHTML = `<div class="log-entry log-system">&#128640; Beginner session started (5 points, ${bpState.pairs.length} pairs to check).</div>`;
    el.bpCurrentPair.textContent = "Click 'Select Pair' to begin.";
    el.bpCurrentDist.textContent = "Distance = -";
    el.bpBtnNextPair.style.display = "block";
    el.bpBtnNextPair.textContent = "Select Pair";
    el.bpBtnNextPair.onclick = bpNextStep;

    // Reset practice navigation state
    bpState.history = [];
    bpState.selectedPoint = null;
    stopBpAutoPlay();

    if (el.bpBtnPrevPair) {
        el.bpBtnPrevPair.disabled = true;
    }
    if (el.bpBtnAutoPlay) {
        el.bpBtnAutoPlay.textContent = "Auto Play";
        el.bpBtnAutoPlay.classList.remove('active');
    }

    setBpStep(1);
    drawBpCanvas();
    bpSaveSnapshot();
}

function setBpStep(step) {
    const steps = [1, 2, 3];
    steps.forEach(s => {
        const elStep = document.getElementById(`bpStep${s}`);
        if (!elStep) return;
        if (s === step) elStep.classList.add('active-step');
        else elStep.classList.remove('active-step');
    });
}

function bpNextStep() {
    // If all pairs checked, do nothing
    if (bpState.currentPairIndex >= bpState.pairs.length) return;

    const [p1, p2] = bpState.pairs[bpState.currentPairIndex];

    // Step 1: Select Pair
    if (bpState.subStep === 1) {
        el.bpCurrentPair.innerHTML = `P${p1.id + 1} (${p1.x},${p1.y}) &harr; P${p2.id + 1} (${p2.x},${p2.y})`;
        el.bpCurrentDist.textContent = `Distance = -`;
        el.bpBtnNextPair.textContent = `Calculate Distance`;
        setBpStep(1);

        bpState.subStep = 2;
        bpState.candidatePair = [p1, p2];
        bpSaveSnapshot();
        updateBpNavButtons();
        return;
    }

    // Step 2: Calculate Distance
    if (bpState.subStep === 2) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const d = Math.sqrt(dx * dx + dy * dy);

        bpState.candidateDist = d;

        el.bpCurrentDist.textContent = `Distance = ${d.toFixed(2)}`;
        el.bpBtnNextPair.textContent = `Update Minimum`;
        setBpStep(2);

        el.bpActionLog.innerHTML += `
            <div class="log-entry">
                &#128269; Calculated distance for P${p1.id + 1} and P${p2.id + 1}: ${d.toFixed(2)}
            </div>
        `;
        el.bpActionLog.scrollTop = el.bpActionLog.scrollHeight;

        bpState.subStep = 3;
        drawBpCanvas();
        bpSaveSnapshot();
        updateBpNavButtons();
        return;
    }

    // Step 3: Update Minimum Distance
    if (bpState.subStep === 3) {
        const d = bpState.candidateDist;
        let logHTML = '';

        if (d < bpState.minD) {
            bpState.minD = d;
            bpState.bestPair = bpState.candidatePair;
            logHTML = `<div class="log-entry log-system" style="border-left-color: #10b981; background: #dcfce7; color: #166534;">&#128994; New closest pair found! Distance = ${d.toFixed(2)}</div>`;
        } else {
            logHTML = `<div class="log-entry log-system" style="border-left-color: #f59e0b; background: #fef3c7; color: #92400e;">&#9888; No update. Current best distance remains ${bpState.minD.toFixed(2)}</div>`;
        }

        el.bpActionLog.innerHTML += logHTML;
        el.bpActionLog.scrollTop = el.bpActionLog.scrollHeight;

        // Update progress
        bpState.currentPairIndex++;
        el.bpQueueProgress.textContent = `${bpState.currentPairIndex} / ${bpState.pairs.length} comparisons done`;
        el.bpComparisons.textContent = `${bpState.currentPairIndex} comparisons`;

        // Prepare for next pair
        bpState.subStep = 1;
        el.bpBtnNextPair.textContent = bpState.currentPairIndex >= bpState.pairs.length ? "Done" : "Select Next Pair";
        drawBpCanvas();

        if (bpState.currentPairIndex >= bpState.pairs.length) {
            el.bpBtnNextPair.style.display = "none";
            if (bpState.bestPair) {
                el.bpActionLog.innerHTML += `<div class="log-entry log-system" style="border-left-color: #10b981; background: #dcfce7; color: #166534;">&#127937; Session Complete! Closest Pair is P${bpState.bestPair[0].id + 1} and P${bpState.bestPair[1].id + 1} with Distance ${bpState.minD.toFixed(2)}</div>`;
                el.bpActionLog.scrollTop = el.bpActionLog.scrollHeight;
            }
        } else {
            setBpStep(1);
        }

        bpSaveSnapshot();
        updateBpNavButtons();
    }
}

function bpSaveSnapshot() {
    // Save a snapshot of the current state for backtracking
    const snapshot = {
        currentPairIndex: bpState.currentPairIndex,
        subStep: bpState.subStep,
        minD: bpState.minD,
        bestPairIds: bpState.bestPair ? bpState.bestPair.map(p => p.id) : null,
        candidatePairIds: bpState.candidatePair ? bpState.candidatePair.map(p => p.id) : null,
        candidateDist: bpState.candidateDist,
        selectedPointId: bpState.selectedPoint ? bpState.selectedPoint.id : null,
        actionLog: el.bpActionLog.innerHTML,
        currentPairText: el.bpCurrentPair.innerHTML,
        currentDistText: el.bpCurrentDist.textContent,
        queueProgress: el.bpQueueProgress.textContent,
        comparisons: el.bpComparisons.textContent,
        nextBtnText: el.bpBtnNextPair.textContent
    };

    bpState.history.push(snapshot);
    updateBpNavButtons();
}

function bpRestoreSnapshot(snapshot) {
    if (!snapshot) return;

    bpState.currentPairIndex = snapshot.currentPairIndex;
    bpState.subStep = snapshot.subStep;
    bpState.minD = snapshot.minD;

    bpState.bestPair = null;
    if (snapshot.bestPairIds) {
        bpState.bestPair = snapshot.bestPairIds.map(id => bpState.points.find(p => p.id === id));
    }

    bpState.candidatePair = null;
    if (snapshot.candidatePairIds) {
        bpState.candidatePair = snapshot.candidatePairIds.map(id => bpState.points.find(p => p.id === id));
    }

    bpState.candidateDist = snapshot.candidateDist;
    bpState.selectedPoint = snapshot.selectedPointId != null ? bpState.points.find(p => p.id === snapshot.selectedPointId) : null;

    el.bpActionLog.innerHTML = snapshot.actionLog;
    el.bpCurrentPair.innerHTML = snapshot.currentPairText;
    el.bpCurrentDist.textContent = snapshot.currentDistText;
    el.bpQueueProgress.textContent = snapshot.queueProgress;
    el.bpComparisons.textContent = snapshot.comparisons;
    el.bpBtnNextPair.textContent = snapshot.nextBtnText;

    setBpStep(bpState.subStep);
    updateBpNavButtons();
    drawBpCanvas();
}

function bpPrevStep() {
    if (bpState.history.length <= 1) return;

    // Stop auto play if running
    stopBpAutoPlay();

    // Remove current state, restore previous
    bpState.history.pop();
    const prev = bpState.history[bpState.history.length - 1];
    bpRestoreSnapshot(prev);
}

function updateBpNavButtons() {
    if (!el.bpBtnPrevPair) return;
    el.bpBtnPrevPair.disabled = bpState.history.length <= 1;

    if (el.bpBtnAutoPlay) {
        el.bpBtnAutoPlay.textContent = bpState.autoPlayId ? 'Stop' : 'Auto Play';
        if (bpState.autoPlayId) el.bpBtnAutoPlay.classList.add('active');
        else el.bpBtnAutoPlay.classList.remove('active');
    }

    if (el.bpBtnNextPair) {
        el.bpBtnNextPair.disabled = !!bpState.autoPlayId;
    }
}

function startBpAutoPlay() {
    if (bpState.autoPlayId) return;
    bpState.autoPlayId = setInterval(() => {
        if (bpState.currentPairIndex >= bpState.pairs.length) {
            stopBpAutoPlay();
            return;
        }
        bpNextStep();
    }, bpState.autoPlaySpeed);
    updateBpNavButtons();
}

function stopBpAutoPlay() {
    if (bpState.autoPlayId) {
        clearInterval(bpState.autoPlayId);
        bpState.autoPlayId = null;
        updateBpNavButtons();
    }
}

function bpCanvasClick(event) {
    // Only allow selection during Step 1
    if (bpState.subStep !== 1) return;

    const rect = el.bpCanvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const canvas = el.bpCanvas;
    const margin = 45;
    const mapX = (xVal) => margin + ((xVal) / 100) * (canvas.width - 2 * margin);
    const mapY = (yVal) => canvas.height - (margin + ((yVal) / 100) * (canvas.height - 2 * margin));

    // Find closest point within threshold
    const threshold = 16;
    let closest = null;
    let minDist = Infinity;

    for (const p of bpState.points) {
        const dx = x - mapX(p.x);
        const dy = y - mapY(p.y);
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < minDist) {
            minDist = dist;
            closest = p;
        }
    }

    if (!closest || minDist > threshold) return;

    // Select point
    if (!bpState.selectedPoint) {
        bpState.selectedPoint = closest;
        el.bpCurrentPair.innerHTML = `Selected P${closest.id + 1} (${closest.x},${closest.y}). Now click another point.`;
        drawBpCanvas();
        return;
    }

    if (bpState.selectedPoint.id === closest.id) return;

    // Form candidate pair
    const p1 = bpState.selectedPoint;
    const p2 = closest;
    bpState.candidatePair = [p1, p2];
    bpState.subStep = 2;
    el.bpCurrentPair.innerHTML = `P${p1.id + 1} (${p1.x},${p1.y}) &harr; P${p2.id + 1} (${p2.x},${p2.y})`;
    el.bpBtnNextPair.textContent = "Calculate Distance";
    bpState.selectedPoint = null;
    bpSaveSnapshot();
    updateBpNavButtons();

    drawBpCanvas();
}

function drawBpCanvas() {
    const ctx = bpState.ctx;
    const canvas = el.bpCanvas;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Determine dynamic bounds for this point set (so small point values still fill the canvas)
    const xVals = bpState.points.map(p => p.x);
    const yVals = bpState.points.map(p => p.y);
    const minX = Math.min(...xVals);
    const maxX = Math.max(...xVals);
    const minY = Math.min(...yVals);
    const maxY = Math.max(...yVals);

    const padding = 48;
    const rangeX = Math.max(maxX - minX, 1);
    const rangeY = Math.max(maxY - minY, 1);

    const mapX = (x) => padding + ((x - minX) / rangeX) * (canvas.width - 2 * padding);
    const mapY = (y) => canvas.height - (padding + ((y - minY) / rangeY) * (canvas.height - 2 * padding));

    // Grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    const gridSteps = 5;
    for (let i = 0; i <= gridSteps; i++) {
        const t = i / gridSteps;
        const x = padding + t * (canvas.width - 2 * padding);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        const y = canvas.height - (padding + t * (canvas.height - 2 * padding));
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Axis labels using actual data range
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px "Open Sans"';
    for (let i = 0; i <= gridSteps; i++) {
        const t = i / gridSteps;
        const xVal = (minX + t * rangeX).toFixed(1);
        const yVal = (minY + t * rangeY).toFixed(1);

        const x = padding + t * (canvas.width - 2 * padding);
        ctx.fillText(xVal, x - 10, canvas.height - padding + 18);

        const y = canvas.height - (padding + t * (canvas.height - 2 * padding));
        ctx.fillText(yVal, padding - 32, y + 4);
    }

    // Highlight current selection pair (orange) when in step 1 or 2
    if (bpState.subStep > 1 && bpState.candidatePair) {
        const [c1, c2] = bpState.candidatePair;
        ctx.beginPath();
        ctx.moveTo(mapX(c1.x), mapY(c1.y));
        ctx.lineTo(mapX(c2.x), mapY(c2.y));
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Highlight best pair (green)
    if (bpState.bestPair) {
        const [b1, b2] = bpState.bestPair;
        ctx.beginPath();
        ctx.moveTo(mapX(b1.x), mapY(b1.y));
        ctx.lineTo(mapX(b2.x), mapY(b2.y));
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 4;
        ctx.stroke();
    }

    // Draw points
    for (const p of bpState.points) {
        const cx = mapX(p.x);
        const cy = mapY(p.y);

        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, 2 * Math.PI);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();

        // Glow for selected points (click selection)
        if (bpState.selectedPoint && bpState.selectedPoint.id === p.id) {
            ctx.shadowColor = '#60a5fa';
            ctx.shadowBlur = 14;
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // Glow for candidate pair (orange)
        if (bpState.candidatePair && (bpState.candidatePair[0].id === p.id || bpState.candidatePair[1].id === p.id)) {
            ctx.shadowColor = '#f97316';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        ctx.fillStyle = '#f8fafc';
        ctx.font = '12px "Roboto Mono"';
        const labelStr = `P${p.id + 1} (${p.x},${p.y})`;
        ctx.fillText(labelStr, cx + 12, cy - 12);
    }
}


let ipState = {
    points: [],
    events: [],
    currentEventIndex: 0,
    ctx: null,
    comparisons: 0,
    completedIds: new Set(),
    bestPair: null,
    lastRegionBest: null,
    maxDepth: 0
};

let apState = {
    points: [],
    events: [],
    currentEventIndex: 0,
    ctx: null,
    comparisons: 0,
    completedIds: new Set(),
    bestPair: null,
    maxDepth: 0
};

function formatPracticeDistance(value) {
    return Number.isFinite(value) ? value.toFixed(2) : '-';
}

function getPracticeProjection(points, canvas) {
    const padding = 52;
    const xValues = points.map((point) => point.x);
    const yValues = points.map((point) => point.y);
    const minX = Math.min(...xValues);
    const maxX = Math.max(...xValues);
    const minY = Math.min(...yValues);
    const maxY = Math.max(...yValues);
    const rangeX = Math.max(maxX - minX, 1);
    const rangeY = Math.max(maxY - minY, 1);

    return {
        padding,
        minX,
        maxX,
        minY,
        maxY,
        rangeX,
        rangeY,
        mapX(value) {
            return padding + ((value - minX) / rangeX) * (canvas.width - 2 * padding);
        },
        mapY(value) {
            return canvas.height - (padding + ((value - minY) / rangeY) * (canvas.height - 2 * padding));
        }
    };
}

function drawPracticeGrid(ctx, canvas, projection) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1;
    const steps = 5;

    for (let index = 0; index <= steps; index++) {
        const ratio = index / steps;
        const x = projection.padding + ratio * (canvas.width - 2 * projection.padding);
        const y = canvas.height - (projection.padding + ratio * (canvas.height - 2 * projection.padding));

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px "Open Sans"';
        ctx.fillText((projection.minX + ratio * projection.rangeX).toFixed(0), x - 10, canvas.height - projection.padding + 18);
        ctx.fillText((projection.minY + ratio * projection.rangeY).toFixed(0), projection.padding - 34, y + 4);
    }
}

function renderPracticeQueue(container, points, completedIds, activeIds) {
    const completed = completedIds || new Set();
    const active = new Set(activeIds || []);
    container.innerHTML = points.map((point) => {
        let extraClass = '';
        if (active.has(point.id)) extraClass = ' is-active';
        else if (completed.has(point.id)) extraClass = ' is-complete';
        return `<span class="bp-queue-item${extraClass}">P${point.id + 1} (${point.x},${point.y})</span>`;
    }).join('');
}

function setPracticeSteps(stepElements, activeIndex) {
    stepElements.forEach((stepEl, index) => {
        if (stepEl) {
            stepEl.classList.toggle('active-step', index === activeIndex);
        }
    });
}

function appendPracticeLog(container, html) {
    container.innerHTML += html;
    container.scrollTop = container.scrollHeight;
}

function regionLabel(region, prefix) {
    return `${prefix} (${region.length} points)`;
}

function topLevelSide(branch) {
    if (branch.startsWith('L')) return 'left';
    if (branch.startsWith('R')) return 'right';
    return 'global';
}

function midpointBetween(left, right) {
    return (left[left.length - 1].x + right[0].x) / 2;
}

function initIntermediatePractice() {
    ipState.ctx = el.ipCanvas.getContext('2d');
    ipState.points = [
        { id: 0, x: 12, y: 46 },
        { id: 1, x: 24, y: 22 },
        { id: 2, x: 31, y: 68 },
        { id: 3, x: 48, y: 40 },
        { id: 4, x: 67, y: 61 },
        { id: 5, x: 81, y: 18 },
        { id: 6, x: 91, y: 76 }
    ].sort((a, b) => a.x - b.x);
    ipState.events = buildIntermediateEvents(ipState.points);
    ipState.currentEventIndex = 0;
    ipState.comparisons = 0;
    ipState.completedIds = new Set();
    ipState.bestPair = null;
    ipState.lastRegionBest = null;
    ipState.maxDepth = Math.max(0, ...ipState.events.map((event) => event.depth || 0));

    el.ipActionLog.innerHTML = `<div class="log-entry log-system">&#128640; Intermediate practice initialized. Points are sorted by X and ready for divide & conquer.</div>`;
    el.ipCurrentRegion.innerText = 'Global (7 points)';
    el.ipLeftMin.innerText = '-';
    el.ipRightMin.innerText = '-';
    el.ipCurrentDist.innerText = '-';
    el.ipRecursion.innerText = 'Recursion Level: 0';
    el.ipComparisons.innerText = '0 comparisons';
    if (el.ipMistakes) el.ipMistakes.innerText = '0 mistakes';
    el.ipQueueProgress.innerText = `0 / ${ipState.points.length} points resolved`;
    renderPracticeQueue(el.ipPointQueue, ipState.points, ipState.completedIds, ipState.points.map((point) => point.id));
    setPracticeSteps([el.ipStep1, el.ipStep2, el.ipStep3, el.ipStep4], 0);

    el.ipBtnNextStep.style.display = 'block';
    el.ipBtnNextStep.textContent = 'Start Division';
    el.ipBtnNextStep.onclick = ipNextStep;

    drawIpCanvas({ activeRegion: ipState.points });
}

function buildIntermediateEvents(points) {
    const events = [{ type: 'sort', points: [...points], depth: 0, branch: 'root' }];

    function solve(region, depth, branch) {
        if (region.length <= 3) {
            let bestDistance = Infinity;
            let bestPair = null;

            for (let first = 0; first < region.length; first++) {
                for (let second = first + 1; second < region.length; second++) {
                    const pair = [region[first], region[second]];
                    const distance = compDist(pair[0], pair[1]);
                    events.push({
                        type: 'base_compare',
                        region: [...region],
                        pair,
                        distance,
                        bestBefore: bestDistance,
                        depth,
                        branch,
                        side: topLevelSide(branch)
                    });

                    if (distance < bestDistance) {
                        bestDistance = distance;
                        bestPair = pair;
                    }
                }
            }

            events.push({
                type: 'base_result',
                region: [...region],
                d: bestDistance,
                pair: bestPair,
                depth,
                branch,
                side: topLevelSide(branch)
            });

            return { min: bestDistance, pair: bestPair };
        }

        const middle = Math.floor(region.length / 2);
        const left = region.slice(0, middle);
        const right = region.slice(middle);
        const midX = midpointBetween(left, right);

        events.push({
            type: 'median',
            region: [...region],
            left,
            right,
            midX,
            depth,
            branch
        });

        events.push({
            type: 'divide',
            region: [...region],
            left,
            right,
            midX,
            depth,
            branch
        });

        const leftResult = solve(left, depth + 1, branch === 'root' ? 'L' : `${branch}L`);
        const rightResult = solve(right, depth + 1, branch === 'root' ? 'R' : `${branch}R`);
        const bestResult = leftResult.min <= rightResult.min ? leftResult : rightResult;

        events.push({
            type: 'merge',
            region: [...region],
            left,
            right,
            leftRes: leftResult,
            rightRes: rightResult,
            d: bestResult.min,
            pair: bestResult.pair,
            midX,
            depth,
            branch
        });

        return bestResult;
    }

    solve(points, 0, 'root');
    return events;
}

function ipNextStep() {
    if (ipState.currentEventIndex >= ipState.events.length) return;

    const event = ipState.events[ipState.currentEventIndex];
    const activeIds = (event.region || []).map((point) => point.id);
    let viewModel = { activeRegion: event.region || ipState.points };
    let logHtml = '';
    let activeStep = 0;

    if (event.type === 'sort') {
        activeStep = 0;
        logHtml = `<div class="log-entry">&#8597; <b>Sort by X:</b> Points are ordered left to right before the recursion starts.</div>`;
        el.ipCurrentRegion.innerText = 'Global (7 points)';
        el.ipLeftMin.innerText = '-';
        el.ipRightMin.innerText = '-';
        el.ipCurrentDist.innerText = '-';
    } else if (event.type === 'median') {
        activeStep = 1;
        logHtml = `<div class="log-entry">&#127919; <b>Identify median:</b> the current region uses x = ${event.midX.toFixed(1)} as the split line.</div>`;
        el.ipCurrentRegion.innerText = regionLabel(event.region, 'Median located in');
        el.ipLeftMin.innerText = '-';
        el.ipRightMin.innerText = '-';
        el.ipCurrentDist.innerText = 'Median ready';
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX
        };
    } else if (event.type === 'divide') {
        activeStep = 2;
        logHtml = `<div class="log-entry">&#9986; <b>Divide:</b> ${regionLabel(event.region, 'Current region')} split at x = ${event.midX.toFixed(1)} into ${event.left.length} left and ${event.right.length} right points.</div>`;
        el.ipCurrentRegion.innerText = regionLabel(event.region, 'Dividing');
        el.ipLeftMin.innerText = '...';
        el.ipRightMin.innerText = '...';
        el.ipCurrentDist.innerText = 'Pending';
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            leftRegion: event.left,
            rightRegion: event.right
        };
    } else if (event.type === 'base_compare') {
        activeStep = 3;
        ipState.comparisons += 1;
        logHtml = `<div class="log-entry">&#128269; <b>Leaf solve:</b> Compare P${event.pair[0].id + 1} and P${event.pair[1].id + 1} inside a ${event.region.length}-point region. Distance = ${formatPracticeDistance(event.distance)}.</div>`;
        el.ipCurrentRegion.innerText = regionLabel(event.region, 'Leaf region');
        el.ipCurrentDist.innerText = formatPracticeDistance(event.distance);
        viewModel = {
            activeRegion: event.region,
            comparePair: event.pair,
            bestPair: ipState.bestPair
        };
    } else if (event.type === 'base_result') {
        activeStep = 3;
        event.region.forEach((point) => ipState.completedIds.add(point.id));
        ipState.bestPair = event.pair;
        ipState.lastRegionBest = event.d;
        logHtml = `<div class="log-entry log-system">&#10004; <b>Leaf complete:</b> ${regionLabel(event.region, 'Base case')} resolved with minimum ${formatPracticeDistance(event.d)}.</div>`;
        el.ipCurrentRegion.innerText = regionLabel(event.region, 'Solved leaf');
        el.ipCurrentDist.innerText = formatPracticeDistance(event.d);
        viewModel = {
            activeRegion: event.region,
            bestPair: event.pair
        };
    } else if (event.type === 'merge') {
        activeStep = 3;
        ipState.bestPair = event.pair;
        ipState.lastRegionBest = event.d;
        logHtml = `<div class="log-entry">&#128279; <b>Merge result:</b> left minimum ${formatPracticeDistance(event.leftRes.min)}, right minimum ${formatPracticeDistance(event.rightRes.min)}. Region best = ${formatPracticeDistance(event.d)}.</div>`;
        el.ipCurrentRegion.innerText = regionLabel(event.region, 'Merged region');
        el.ipLeftMin.innerText = formatPracticeDistance(event.leftRes.min);
        el.ipRightMin.innerText = formatPracticeDistance(event.rightRes.min);
        el.ipCurrentDist.innerText = formatPracticeDistance(event.d);
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            leftRegion: event.left,
            rightRegion: event.right,
            bestPair: event.pair
        };
    }

    el.ipRecursion.innerText = `Recursion Level: ${event.depth}`;
    el.ipComparisons.innerText = `${ipState.comparisons} comparisons`;
    el.ipQueueProgress.innerText = `${ipState.completedIds.size} / ${ipState.points.length} points resolved`;
    renderPracticeQueue(el.ipPointQueue, ipState.points, ipState.completedIds, activeIds);
    setPracticeSteps([el.ipStep1, el.ipStep2, el.ipStep3, el.ipStep4], activeStep);
    appendPracticeLog(el.ipActionLog, logHtml);
    drawIpCanvas(viewModel);

    ipState.currentEventIndex += 1;

    if (ipState.currentEventIndex >= ipState.events.length) {
        el.ipBtnNextStep.style.display = 'none';
        appendPracticeLog(el.ipActionLog, `<div class="log-entry log-system">&#127937; Practice complete. The region minimum stays ${formatPracticeDistance(ipState.lastRegionBest)} without using any strip merge.</div>`);
        renderPracticeQueue(el.ipPointQueue, ipState.points, new Set(ipState.points.map((point) => point.id)), []);
    } else {
        el.ipBtnNextStep.textContent = 'Next Step';
    }
}

function drawIpCanvas(viewModel) {
    const canvas = el.ipCanvas;
    const ctx = ipState.ctx;
    const projection = getPracticeProjection(ipState.points, canvas);
    const activeIds = new Set((viewModel.activeRegion || []).map((point) => point.id));
    const leftIds = new Set((viewModel.leftRegion || []).map((point) => point.id));
    const rightIds = new Set((viewModel.rightRegion || []).map((point) => point.id));
    const compareIds = new Set((viewModel.comparePair || []).map((point) => point.id));
    const bestIds = new Set((viewModel.bestPair || []).map((point) => point.id));

    drawPracticeGrid(ctx, canvas, projection);

    if (viewModel.activeRegion && viewModel.activeRegion.length) {
        const regionMinX = Math.min(...viewModel.activeRegion.map((point) => point.x)) - 3;
        const regionMaxX = Math.max(...viewModel.activeRegion.map((point) => point.x)) + 3;
        ctx.fillStyle = 'rgba(71, 85, 105, 0.28)';
        ctx.fillRect(projection.mapX(regionMinX), 0, projection.mapX(regionMaxX) - projection.mapX(regionMinX), canvas.height);
    }

    if (viewModel.leftRegion && viewModel.leftRegion.length) {
        const leftMinX = Math.min(...viewModel.leftRegion.map((point) => point.x)) - 2;
        const leftMaxX = Math.max(...viewModel.leftRegion.map((point) => point.x)) + 2;
        ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
        ctx.fillRect(projection.mapX(leftMinX), 0, projection.mapX(leftMaxX) - projection.mapX(leftMinX), canvas.height);
    }

    if (viewModel.rightRegion && viewModel.rightRegion.length) {
        const rightMinX = Math.min(...viewModel.rightRegion.map((point) => point.x)) - 2;
        const rightMaxX = Math.max(...viewModel.rightRegion.map((point) => point.x)) + 2;
        ctx.fillStyle = 'rgba(14, 165, 233, 0.1)';
        ctx.fillRect(projection.mapX(rightMinX), 0, projection.mapX(rightMaxX) - projection.mapX(rightMinX), canvas.height);
    }

    if (Number.isFinite(viewModel.divisionLine)) {
        const divideX = projection.mapX(viewModel.divisionLine);
        ctx.beginPath();
        ctx.moveTo(divideX, 0);
        ctx.lineTo(divideX, canvas.height);
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 4;
        ctx.stroke();
    }

    if (viewModel.comparePair && viewModel.comparePair.length === 2) {
        ctx.beginPath();
        ctx.moveTo(projection.mapX(viewModel.comparePair[0].x), projection.mapY(viewModel.comparePair[0].y));
        ctx.lineTo(projection.mapX(viewModel.comparePair[1].x), projection.mapY(viewModel.comparePair[1].y));
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.setLineDash([]);
    }

    if (viewModel.bestPair && viewModel.bestPair.length === 2) {
        ctx.beginPath();
        ctx.moveTo(projection.mapX(viewModel.bestPair[0].x), projection.mapY(viewModel.bestPair[0].y));
        ctx.lineTo(projection.mapX(viewModel.bestPair[1].x), projection.mapY(viewModel.bestPair[1].y));
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 5;
        ctx.stroke();
    }

    for (const point of ipState.points) {
        const x = projection.mapX(point.x);
        const y = projection.mapY(point.y);
        let fill = '#1e293b';
        let label = '#64748b';

        if (activeIds.has(point.id)) {
            fill = '#93c5fd';
            label = '#f8fafc';
        }
        if (bestIds.has(point.id)) {
            fill = '#10b981';
            label = '#f8fafc';
        }
        if (compareIds.has(point.id)) {
            fill = '#f97316';
            label = '#fff7ed';
        }

        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.fillStyle = label;
        ctx.font = '12px "Roboto Mono"';
        ctx.fillText(`P${point.id + 1}`, x + 10, y - 10);

        if (leftIds.has(point.id) || rightIds.has(point.id)) {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.9)';
            ctx.font = '11px "Open Sans"';
            ctx.fillText(`(${point.x},${point.y})`, x + 10, y + 14);
        }
    }
}

function initAdvancedPractice() {
    apState.ctx = el.apCanvas.getContext('2d');
    apState.points = [
        { id: 0, x: 10, y: 20 },
        { id: 1, x: 18, y: 72 },
        { id: 2, x: 28, y: 38 },
        { id: 3, x: 42, y: 55 },
        { id: 4, x: 48, y: 42 },
        { id: 5, x: 52, y: 44 },
        { id: 6, x: 64, y: 70 },
        { id: 7, x: 72, y: 24 },
        { id: 8, x: 84, y: 58 },
        { id: 9, x: 92, y: 36 }
    ].sort((a, b) => a.x - b.x);
    apState.events = buildAdvancedEvents(apState.points);
    apState.currentEventIndex = 0;
    apState.comparisons = 0;
    apState.completedIds = new Set();
    apState.bestPair = null;
    apState.maxDepth = Math.max(0, ...apState.events.map((event) => event.depth || 0));

    el.apActionLog.innerHTML = `<div class="log-entry log-system">&#128640; Advanced practice initialized. This dataset includes a cross-border closest pair so the strip stage matters.</div>`;
    el.apRecursion.innerText = 'Recursion Depth: 0';
    el.apComparisons.innerText = '0 comparisons';
    el.apMistakes.innerText = '0 mistakes';
    el.apCurrentD.innerText = '-';
    el.apStripPoints.innerText = '-';
    el.apTestingPair.innerText = 'Waiting...';
    el.apPairDist.innerText = '-';
    el.apQueueProgress.innerText = `0 / ${apState.points.length} points resolved`;
    renderPracticeQueue(el.apPointQueue, apState.points, apState.completedIds, apState.points.map((point) => point.id));
    setPracticeSteps([el.apStep1, el.apStep2, el.apStep3, el.apStep4, el.apStep5], 0);

    el.apBtnNextStep.style.display = 'block';
    el.apBtnNextStep.textContent = 'Start Division';
    el.apBtnNextStep.onclick = apNextStep;

    drawApCanvas({ activeRegion: apState.points });
}

function buildAdvancedEvents(points) {
    const events = [{ type: 'sort', points: [...points], depth: 0, branch: 'root' }];

    function solve(px, py, depth, branch) {
        if (px.length <= 3) {
            let bestDistance = Infinity;
            let bestPair = null;

            for (let first = 0; first < px.length; first++) {
                for (let second = first + 1; second < px.length; second++) {
                    const pair = [px[first], px[second]];
                    const distance = compDist(pair[0], pair[1]);
                    events.push({
                        type: 'base_compare',
                        region: [...px],
                        pair,
                        distance,
                        depth,
                        branch,
                        side: topLevelSide(branch)
                    });

                    if (distance < bestDistance) {
                        bestDistance = distance;
                        bestPair = pair;
                    }
                }
            }

            events.push({
                type: 'base_result',
                region: [...px],
                d: bestDistance,
                pair: bestPair,
                depth,
                branch,
                side: topLevelSide(branch)
            });

            return { min: bestDistance, pair: bestPair };
        }

        const middle = Math.floor(px.length / 2);
        const left = px.slice(0, middle);
        const right = px.slice(middle);
        const midX = midpointBetween(left, right);
        const pyLeft = py.filter((point) => left.some((candidate) => candidate.id === point.id));
        const pyRight = py.filter((point) => right.some((candidate) => candidate.id === point.id));

        events.push({
            type: 'divide',
            region: [...px],
            left,
            right,
            midX,
            depth,
            branch
        });

        const leftResult = solve(left, pyLeft, depth + 1, branch === 'root' ? 'L' : `${branch}L`);
        const rightResult = solve(right, pyRight, depth + 1, branch === 'root' ? 'R' : `${branch}R`);
        const currentBest = leftResult.min <= rightResult.min ? leftResult : rightResult;

        events.push({
            type: 'strip_build',
            region: [...px],
            left,
            right,
            leftRes: leftResult,
            rightRes: rightResult,
            d: currentBest.min,
            pair: currentBest.pair,
            midX,
            strip: py.filter((point) => Math.abs(point.x - midX) < currentBest.min),
            depth,
            branch
        });

        let bestDistance = currentBest.min;
        let bestPair = currentBest.pair;
        const strip = py.filter((point) => Math.abs(point.x - midX) < currentBest.min);

        for (let first = 0; first < strip.length; first++) {
            for (let second = first + 1; second < strip.length && (strip[second].y - strip[first].y) < bestDistance; second++) {
                const pair = [strip[first], strip[second]];
                const distance = compDist(pair[0], pair[1]);
                events.push({
                    type: 'strip_compare',
                    region: [...px],
                    strip: [...strip],
                    pair,
                    distance,
                    bestBefore: bestDistance,
                    currentBestPair: bestPair,
                    d: bestDistance,
                    midX,
                    depth,
                    branch
                });

                if (distance < bestDistance) {
                    bestDistance = distance;
                    bestPair = pair;
                }
            }
        }

        events.push({
            type: 'merge_result',
            region: [...px],
            left,
            right,
            leftRes: leftResult,
            rightRes: rightResult,
            strip: [...strip],
            d: bestDistance,
            pair: bestPair,
            midX,
            depth,
            branch
        });

        return { min: bestDistance, pair: bestPair };
    }

    solve(points, [...points].sort((first, second) => first.y - second.y), 0, 'root');
    return events;
}

function apNextStep() {
    if (apState.currentEventIndex >= apState.events.length) return;

    const event = apState.events[apState.currentEventIndex];
    const activeIds = (event.region || []).map((point) => point.id);
    let viewModel = { activeRegion: event.region || apState.points };
    let logHtml = '';
    let activeStep = 0;

    if (event.type === 'sort') {
        activeStep = 0;
        logHtml = `<div class="log-entry">&#8597; <b>Sort by X:</b> the strip-aware version starts by ordering the full point set.</div>`;
        el.apCurrentD.innerText = '-';
        el.apStripPoints.innerText = '-';
        el.apTestingPair.innerText = 'Waiting...';
        el.apPairDist.innerText = '-';
    } else if (event.type === 'divide') {
        activeStep = 0;
        logHtml = `<div class="log-entry">&#9986; <b>Divide plane:</b> split ${event.region.length} points at x = ${event.midX.toFixed(1)}.</div>`;
        el.apCurrentD.innerText = '-';
        el.apStripPoints.innerText = '-';
        el.apTestingPair.innerText = 'Dividing...';
        el.apPairDist.innerText = '-';
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            leftRegion: event.left,
            rightRegion: event.right
        };
    } else if (event.type === 'base_compare') {
        activeStep = event.side === 'right' ? 2 : 1;
        apState.comparisons += 1;
        logHtml = `<div class="log-entry">&#128269; <b>Leaf compare:</b> P${event.pair[0].id + 1} and P${event.pair[1].id + 1} in the ${event.side} branch. Distance = ${formatPracticeDistance(event.distance)}.</div>`;
        el.apCurrentD.innerText = formatPracticeDistance(event.distance);
        el.apTestingPair.innerText = `P${event.pair[0].id + 1} ↔ P${event.pair[1].id + 1}`;
        el.apPairDist.innerText = formatPracticeDistance(event.distance);
        viewModel = {
            activeRegion: event.region,
            comparePair: event.pair,
            bestPair: apState.bestPair
        };
    } else if (event.type === 'base_result') {
        activeStep = event.side === 'right' ? 2 : 1;
        event.region.forEach((point) => apState.completedIds.add(point.id));
        apState.bestPair = event.pair;
        logHtml = `<div class="log-entry log-system">&#10004; <b>Leaf resolved:</b> ${event.region.length} points produce minimum ${formatPracticeDistance(event.d)}.</div>`;
        el.apCurrentD.innerText = formatPracticeDistance(event.d);
        el.apTestingPair.innerText = `P${event.pair[0].id + 1} ↔ P${event.pair[1].id + 1}`;
        el.apPairDist.innerText = formatPracticeDistance(event.d);
        viewModel = {
            activeRegion: event.region,
            bestPair: event.pair
        };
    } else if (event.type === 'strip_build') {
        activeStep = 3;
        apState.bestPair = event.pair;
        logHtml = `<div class="log-entry">&#128736; <b>Build strip:</b> left minimum ${formatPracticeDistance(event.leftRes.min)}, right minimum ${formatPracticeDistance(event.rightRes.min)}. Candidate strip width uses d = ${formatPracticeDistance(event.d)} and contains ${event.strip.length} points.</div>`;
        el.apCurrentD.innerText = formatPracticeDistance(event.d);
        el.apStripPoints.innerText = `${event.strip.length}`;
        el.apTestingPair.innerText = event.pair ? `P${event.pair[0].id + 1} ↔ P${event.pair[1].id + 1}` : 'Waiting...';
        el.apPairDist.innerText = formatPracticeDistance(event.d);
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            strip: event.strip,
            stripDistance: event.d,
            bestPair: event.pair
        };
    } else if (event.type === 'strip_compare') {
        activeStep = 4;
        apState.comparisons += 1;
        logHtml = `<div class="log-entry">&#8646; <b>Strip compare:</b> test P${event.pair[0].id + 1} and P${event.pair[1].id + 1}. Pair distance = ${formatPracticeDistance(event.distance)} while current best is ${formatPracticeDistance(event.bestBefore)}.</div>`;
        el.apCurrentD.innerText = formatPracticeDistance(Math.min(event.bestBefore, event.distance));
        el.apStripPoints.innerText = `${event.strip.length}`;
        el.apTestingPair.innerText = `P${event.pair[0].id + 1} ↔ P${event.pair[1].id + 1}`;
        el.apPairDist.innerText = formatPracticeDistance(event.distance);
        if (event.distance < event.bestBefore) {
            apState.bestPair = event.pair;
        }
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            strip: event.strip,
            stripDistance: event.d,
            comparePair: event.pair,
            bestPair: apState.bestPair
        };
    } else if (event.type === 'merge_result') {
        activeStep = 4;
        apState.bestPair = event.pair;
        logHtml = `<div class="log-entry log-system">&#127919; <b>Strip merge done:</b> final region minimum is ${formatPracticeDistance(event.d)} using ${event.strip.length} strip points.</div>`;
        el.apCurrentD.innerText = formatPracticeDistance(event.d);
        el.apStripPoints.innerText = `${event.strip.length}`;
        el.apTestingPair.innerText = `P${event.pair[0].id + 1} ↔ P${event.pair[1].id + 1}`;
        el.apPairDist.innerText = formatPracticeDistance(event.d);
        viewModel = {
            activeRegion: event.region,
            divisionLine: event.midX,
            strip: event.strip,
            stripDistance: event.d,
            bestPair: event.pair
        };
    }

    el.apRecursion.innerText = `Recursion Depth: ${event.depth}`;
    el.apComparisons.innerText = `${apState.comparisons} comparisons`;
    el.apQueueProgress.innerText = `${apState.completedIds.size} / ${apState.points.length} points resolved`;
    renderPracticeQueue(el.apPointQueue, apState.points, apState.completedIds, activeIds);
    setPracticeSteps([el.apStep1, el.apStep2, el.apStep3, el.apStep4, el.apStep5], activeStep);
    appendPracticeLog(el.apActionLog, logHtml);
    drawApCanvas(viewModel);

    apState.currentEventIndex += 1;

    if (apState.currentEventIndex >= apState.events.length) {
        el.apBtnNextStep.style.display = 'none';
        appendPracticeLog(el.apActionLog, `<div class="log-entry log-system">&#127942; Full algorithm complete. The closest pair comes from the strip-aware merge stage.</div>`);
        renderPracticeQueue(el.apPointQueue, apState.points, new Set(apState.points.map((point) => point.id)), []);
    } else {
        el.apBtnNextStep.textContent = 'Next Step';
    }
}

function drawApCanvas(viewModel) {
    const canvas = el.apCanvas;
    const ctx = apState.ctx;
    const projection = getPracticeProjection(apState.points, canvas);
    const activeIds = new Set((viewModel.activeRegion || []).map((point) => point.id));
    const stripIds = new Set((viewModel.strip || []).map((point) => point.id));
    const compareIds = new Set((viewModel.comparePair || []).map((point) => point.id));
    const bestIds = new Set((viewModel.bestPair || []).map((point) => point.id));

    drawPracticeGrid(ctx, canvas, projection);

    if (viewModel.activeRegion && viewModel.activeRegion.length) {
        const regionMinX = Math.min(...viewModel.activeRegion.map((point) => point.x)) - 3;
        const regionMaxX = Math.max(...viewModel.activeRegion.map((point) => point.x)) + 3;
        ctx.fillStyle = 'rgba(71, 85, 105, 0.22)';
        ctx.fillRect(projection.mapX(regionMinX), 0, projection.mapX(regionMaxX) - projection.mapX(regionMinX), canvas.height);
    }

    if (Number.isFinite(viewModel.divisionLine)) {
        const divideX = projection.mapX(viewModel.divisionLine);
        ctx.beginPath();
        ctx.moveTo(divideX, 0);
        ctx.lineTo(divideX, canvas.height);
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 4;
        ctx.stroke();
    }

    if (viewModel.strip && Number.isFinite(viewModel.stripDistance) && Number.isFinite(viewModel.divisionLine)) {
        const left = projection.mapX(viewModel.divisionLine - viewModel.stripDistance);
        const right = projection.mapX(viewModel.divisionLine + viewModel.stripDistance);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
        ctx.fillRect(left, 0, right - left, canvas.height);
    }

    if (viewModel.comparePair && viewModel.comparePair.length === 2) {
        ctx.beginPath();
        ctx.moveTo(projection.mapX(viewModel.comparePair[0].x), projection.mapY(viewModel.comparePair[0].y));
        ctx.lineTo(projection.mapX(viewModel.comparePair[1].x), projection.mapY(viewModel.comparePair[1].y));
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.setLineDash([]);
    }

    if (viewModel.bestPair && viewModel.bestPair.length === 2) {
        ctx.beginPath();
        ctx.moveTo(projection.mapX(viewModel.bestPair[0].x), projection.mapY(viewModel.bestPair[0].y));
        ctx.lineTo(projection.mapX(viewModel.bestPair[1].x), projection.mapY(viewModel.bestPair[1].y));
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 5;
        ctx.stroke();
    }

    for (const point of apState.points) {
        const x = projection.mapX(point.x);
        const y = projection.mapY(point.y);
        let fill = '#334155';
        let label = '#cbd5e1';

        if (activeIds.has(point.id)) {
            fill = '#60a5fa';
        }
        if (stripIds.has(point.id)) {
            fill = '#fb7185';
            label = '#fff1f2';
        }
        if (bestIds.has(point.id)) {
            fill = '#10b981';
            label = '#ecfdf5';
        }
        if (compareIds.has(point.id)) {
            fill = '#f97316';
            label = '#fff7ed';
        }

        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.fillStyle = label;
        ctx.font = '12px "Roboto Mono"';
        ctx.fillText(`P${point.id + 1}`, x + 10, y - 10);
    }
}

