import { Wllama, LoggerWithoutDebug } from '@wllama/wllama';
import WasmFromCDN from '@wllama/wllama/esm/wasm-from-cdn.js';

const MODEL_URL =
  'https://huggingface.co/sydneyfong/qwen3-english-correction/resolve/main/qwen3-0.6b-english-correction-q8_0.gguf';

const SYSTEM_PROMPT =
  'You are an English editor. Fix grammar, word choice and phrasing of the given English sentence. Reply with the corrected sentence only, with no explanations. If the sentence is already correct, reply with it unchanged.';

let wllama = null;

export async function loadModel(onProgress) {
  wllama = new Wllama(WasmFromCDN, {
    logger: LoggerWithoutDebug,
  });

  // Use compat mode on localhost (needed for SharedArrayBuffer / multi-thread)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    wllama.setCompat('default');
  }

  await wllama.loadModelFromUrl(MODEL_URL, {
    progressCallback: (data) => {
      if (onProgress) {
        onProgress(data.loaded, data.total);
      }
    },
  });

  return wllama;
}

export async function correctSentence(sentence) {
  if (!wllama) throw new Error('Model not loaded');

  const userContent = `English sentence: ${sentence}`;

  const response = await wllama.createChatCompletion({
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userContent },
    ],
    max_tokens: 80,
    temperature: 0.0,
  });

  return response.choices[0].message.content.trim();
}

export function isModelLoaded() {
  return wllama !== null;
}

export async function clearCache() {
  if (!wllama) return;
  await wllama.cacheManager.clear();
}

export async function reloadModel(onProgress) {
  // Create a fresh Wllama instance and reload the model
  wllama = new Wllama(WasmFromCDN, {
    logger: LoggerWithoutDebug,
  });

  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    wllama.setCompat('default');
  }

  await wllama.loadModelFromUrl(MODEL_URL, {
    progressCallback: (data) => {
      if (onProgress) {
        onProgress(data.loaded, data.total);
      }
    },
  });

  return wllama;
}
