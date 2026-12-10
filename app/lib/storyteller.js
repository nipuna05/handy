// Helpers for the bedtime story "storyteller" read-aloud.

// Speed and pitch combinations that suit children. Real child voices depend on the device,
// so these use a slower pace and a slightly higher, warmer pitch.
export const PRESETS = {
  soft:     { icon: '🌙', label: 'Soft bedtime',        rate: 0.75, pitch: 1.05 },
  cheerful: { icon: '🌟', label: 'Cheerful storyteller', rate: 0.9,  pitch: 1.25 },
  buddy:    { icon: '🧸', label: 'Little buddy',        rate: 0.85, pitch: 1.5 },
};

export const DEFAULT_CFG = { voiceURI: '', rate: 0.9, pitch: 1.25, auto: false };

// Friendly, natural-sounding voices first. English only; falls back to every voice if none are English.
export function rankVoices(voices) {
  const en = voices.filter(v => /^en([-_]|$)/i.test(v.lang));
  const list = en.length ? en : voices;
  const score = v => {
    let s = 0;
    if (/natural|neural|online/i.test(v.name)) s += 5;
    if (/google/i.test(v.name)) s += 3;
    if (/samantha|aria|jenny|libby|sonia|serena|karen|moira|tessa|hazel|susan|zira|ava|allison|nicky|ana|emma|olivia|female/i.test(v.name)) s += 2;
    if (/^en-(us|gb|au)/i.test(v.lang)) s += 1;
    return s;
  };
  return [...list].sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
}

// Split paragraphs into sentences. Emojis are removed so the voice does not say "crescent moon".
export function toChunks(paras) {
  const chunks = [];
  paras.forEach((para, pi) => {
    const sentences = para
      .replace(/\p{Extended_Pictographic}️?/gu, '')
      .split(/\n+/)
      .flatMap(line => line.match(/[^.!?]+[.!?]+["”')]*\s*|[^.!?]+$/g) || [])
      .map(s => s.trim())
      .filter(s => /[\p{L}\p{N}]/u.test(s));
    sentences.forEach((text, si) => chunks.push({ text, para: pi, lastInPara: si === sentences.length - 1 }));
  });
  return chunks;
}
