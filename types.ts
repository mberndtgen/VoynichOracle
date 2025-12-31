
export type ImageSize = '1K' | '2K' | '4K';
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface GenerationState {
  isGenerating: boolean;
  error: string | null;
  imageUrl: string | null;
  prompt: string;
}

export enum ManuscriptType {
  BOTANICAL = 'Botanical (Bizarre Plants)',
  ASTRONOMICAL = 'Astronomical (Cosmic Diagrams)',
  BIOLOGICAL = 'Biological (Mysterious Figures)',
  PHARMACEUTICAL = 'Pharmaceutical (Jars and Herbs)',
}
