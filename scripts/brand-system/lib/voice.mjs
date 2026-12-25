// Voice page of the guidelines. Everything in the "write" column is quoted from ixean.tech.
// The principles describe how that copy is written; they are a draft until IXEAN approves them.
// Set VOICE to null to leave the page out of the build.
export const VOICE = {
  title: 'Say what it does, then give the number',
  lede: 'IXEAN writes for people who need to know what a system does in the field. State the outcome in plain words, back it with a figure, and stop. The examples are from ixean.tech.',
  principles: [
    ['Lead with the outcome', 'Open with what happens in the field. Explain how it works second.'],
    ['Give the number', 'Range, frame rate, size. A figure does more than an adjective.'],
    ['One reason, one clause', 'Add the cause after a comma or "so", in the same sentence.'],
    ['Plain and short', 'Everyday verbs, short sentences. No buzzwords, no exclamation marks.'],
  ],
  examples: [
    ['Drone swarms that keep flying when the signal is jammed.', 'Next-generation resilient swarm technology.'],
    ['The AI runs on the drone. Jam the signal and the mission carries on.', 'Our edge-native architecture ensures mission continuity.'],
    ['Object detection and tracking that runs on an ordinary CPU, so it fits on small drones.', 'State-of-the-art computer vision, optimised for efficiency.'],
    ['Wide-area ISR swarm · up to 8 km radius', 'Unmatched long-range performance'],
  ],
  note: 'Draft, pending approval. Write IXEAN and SIAS in capitals. Write product names as the website does: Lawin, Uwak, Keris, Mata, Landas, Diwa.',
};
