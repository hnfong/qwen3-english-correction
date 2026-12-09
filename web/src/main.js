import { loadModel, correctSentence, isModelLoaded, clearCache, reloadModel } from './model.js';
import { splitSentences, isCorrectable } from './sentences.js';
import { diffWords } from 'diff';

// DOM elements
const statusIndicator = document.getElementById('status-indicator');
const statusText = document.getElementById('status-text');
const statusProgress = document.getElementById('status-progress');
const statusProgressFill = document.getElementById('status-progress-fill');
const inputText = document.getElementById('input-text');
const btnCorrect = document.getElementById('btn-correct');
const btnClear = document.getElementById('btn-clear');
const btnCache = document.getElementById('btn-cache');
const outputArea = document.getElementById('output-area');

// State
let modelReady = false;

function setStatus(state, text, showProgress = false) {
  statusIndicator.className = `status-indicator ${state}`;
  statusText.textContent = text;
  statusProgress.classList.toggle('hidden', !showProgress);
  if (showProgress) {
    statusProgressFill.style.width = '0%';
  }
}

function enableUI() {
  inputText.disabled = false;
  btnCorrect.disabled = false;
  btnClear.disabled = false;
  btnCache.disabled = false;
}

function disableUI() {
  inputText.disabled = true;
  btnCorrect.disabled = true;
  btnClear.disabled = true;
  btnCache.disabled = true;
}

async function init() {
  setStatus('loading', 'Downloading model (~600MB, one-time)…', true);

  try {
    await loadModel((loaded, total) => {
      if (total > 0) {
        const pct = Math.round((loaded / total) * 100);
        statusProgressFill.style.width = `${pct}%`;
        statusText.textContent = `Downloading model… ${pct}%`;
      }
    });

    modelReady = true;
    setStatus('ready', 'Model loaded and ready.');
    enableUI();
  } catch (err) {
    console.error('Failed to load model:', err);
    setStatus('error', `Failed to load model: ${err.message}`);
  }
}

function renderDiff(original, corrected) {
  const parts = diffWords(original, corrected);
  const frag = document.createDocumentFragment();

  for (const part of parts) {
    if (part.added) {
      const span = document.createElement('span');
      span.className = 'diff-add';
      span.textContent = part.value;
      frag.appendChild(span);
    } else if (part.removed) {
      const span = document.createElement('span');
      span.className = 'diff-del';
      span.textContent = part.value;
      frag.appendChild(span);
    } else {
      frag.appendChild(document.createTextNode(part.value));
    }
  }

  return frag;
}

function renderResults(results) {
  outputArea.innerHTML = '';

  if (results.length === 0) {
    outputArea.innerHTML = '<p class="placeholder-text">No correctable sentences found.</p>';
    return;
  }

  for (const { original, corrected, changed } of results) {
    const card = document.createElement('div');
    card.className = `sentence-card ${changed ? 'corrected' : 'unchanged'}`;

    const badge = document.createElement('div');
    badge.className = `badge ${changed ? 'fixed' : 'ok'}`;
    badge.textContent = changed ? 'FIXED' : 'OK';

    const textEl = document.createElement('div');
    textEl.className = 'corrected-text';

    if (changed) {
      textEl.appendChild(renderDiff(original, corrected));
    } else {
      textEl.textContent = corrected;
    }

    card.appendChild(badge);
    card.appendChild(textEl);
    outputArea.appendChild(card);
  }
}

async function handleCorrect() {
  // If model is not loaded, reload it first
  if (!modelReady) {
    await handleReloadModel();
    return;
  }

  const text = inputText.value.trim();
  if (!text) return;

  const sentences = splitSentences(text).filter(isCorrectable);
  if (sentences.length === 0) {
    outputArea.innerHTML = '<p class="placeholder-text">No correctable sentences found.</p>';
    return;
  }

  disableUI();
  setStatus('working', `Correcting ${sentences.length} sentence(s)…`);
  outputArea.innerHTML = '<p class="placeholder-text">Working…</p>';

  const results = [];

  try {
    for (let i = 0; i < sentences.length; i++) {
      const sentence = sentences[i];
      statusText.textContent = `Correcting ${i + 1}/${sentences.length}: ${sentence.slice(0, 60)}…`;

      let corrected;
      try {
        corrected = await correctSentence(sentence);
      } catch (err) {
        console.error(`Failed to correct: ${sentence}`, err);
        corrected = sentence;
      }

      // Clean up: remove quotes if model added them, take first line only
      corrected = corrected.split('\n')[0].trim();
      if ((corrected.startsWith('"') && corrected.endsWith('"')) ||
          (corrected.startsWith("'") && corrected.endsWith("'"))) {
        corrected = corrected.slice(1, -1);
      }

      const changed = corrected !== sentence;
      results.push({ original: sentence, corrected, changed });

      // Render incrementally
      renderResults(results);
    }

    setStatus('ready', `Done. ${results.filter(r => r.changed).length} sentence(s) corrected.`);
  } catch (err) {
    console.error('Correction failed:', err);
    setStatus('error', `Error: ${err.message}`);
  }

  enableUI();
}

async function handleReloadModel() {
  disableUI();
  setStatus('loading', 'Downloading model (~600MB)…', true);

  try {
    await reloadModel((loaded, total) => {
      if (total > 0) {
        const pct = Math.round((loaded / total) * 100);
        statusProgressFill.style.width = `${pct}%`;
        statusText.textContent = `Downloading model… ${pct}%`;
      }
    });

    modelReady = true;
    btnCorrect.textContent = 'Correct';
    setStatus('ready', 'Model loaded and ready.');
    enableUI();
  } catch (err) {
    console.error('Failed to reload model:', err);
    setStatus('error', `Error: ${err.message}`);
    enableUI();
  }
}

function handleClear() {
  inputText.value = '';
  outputArea.innerHTML = '<p class="placeholder-text">Corrections will appear here.</p>';
}

async function handleClearCache() {
  disableUI();
  setStatus('loading', 'Clearing cache…');

  try {
    await clearCache();
    modelReady = false;
    btnCorrect.textContent = 'Reload model';
    setStatus('ready', 'Cache cleared. Click "Reload model" to re-download.');
    enableUI();
  } catch (err) {
    console.error('Failed to clear cache:', err);
    setStatus('error', `Error: ${err.message}`);
    enableUI();
  }
}

btnCorrect.addEventListener('click', handleCorrect);
btnClear.addEventListener('click', handleClear);
btnCache.addEventListener('click', handleClearCache);

// Start
init();
