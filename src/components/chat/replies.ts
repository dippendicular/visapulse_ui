/**
 * Arora's replies. Rule-based for now; later this module is swapped for a call to the cms AI
 * endpoint (grounded on site content, with human handoff — docs/13 Phase 4).
 * SPEC-QUESTION: docs/13 says "no legal advice"; client wants Arora to advise with a mistakes warning. Confirm wording with the RCIC.
 */
const GREETING = /^\s*(hi+|hello+|hey+|hiya|good (morning|afternoon|evening)|salam|assalamu ?alaikum|as-?salamu ?alaykum)\b/i;

export function aroraReply(text: string): string {
  if (GREETING.test(text)) return 'Hello! I’m Arora. How can I help you today?';
  return 'Sorry, I don’t have any knowledge yet. Please wait — I’m still learning.';
}

export const WELCOME = 'Hi, I’m Arora, the Visa Pulse assistant. Say hello, or ask me anything.';
