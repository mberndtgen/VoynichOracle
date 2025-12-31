
import { ManuscriptType } from './types';

export const SYSTEM_PROMPT_PREFIX = `Transform the user's question into a detailed visual description for a Voynich Manuscript folio. 
The style must strictly adhere to the Voynich manuscript (MS 408) aesthetic: 
- Aged vellum/parchment background with stains and creases.
- Delicate, slightly crude quill-and-ink outlines in dark brown or black.
- Flat, muted watercolor washes in specific colors: herbal greens, earthy reds, dull blues, and ochre yellows.
- Abundant 'Voynichese' scripture (mysterious, unintelligible circular or linear handwriting) surrounding the illustrations.
- Imagery should look medieval, mysterious, ambiguous, and pseudoscientific.`;

export const MANUSCRIPT_DESCRIPTIONS: Record<ManuscriptType, string> = {
  [ManuscriptType.BOTANICAL]: "Featuring a bizarre, non-existent plant with intricate, stylized roots, mismatched leaves and bulbs, sometimes fantastical flowers.",
  [ManuscriptType.ASTRONOMICAL]: "A complex circular diagram containing stylized stars and planets, suns with faces, point-symmetric pattern, figures (humans and animals and everything in-between), and celestial spheres connected by thin lines.",
  [ManuscriptType.BIOLOGICAL]: "Small, stylized human figures (nymphs) interacting with interconnected tubes, roots, or vines, green- or blue-tinted baths and ponds, and organic plumbing systems.",
  [ManuscriptType.PHARMACEUTICAL]: "Rows of stylized apothecary jars and containers alongside strange roots, herbs, and medicinal preparations.",
};
