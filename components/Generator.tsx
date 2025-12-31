
import React, { useState } from 'react';
import { generateVoynichImage } from '../services/gemini';
import { ImageSize, AspectRatio, ManuscriptType, GenerationState } from '../types';
import { SYSTEM_PROMPT_PREFIX, MANUSCRIPT_DESCRIPTIONS } from '../constants';

interface Props {
  onAuthError: () => void;
}

const Generator: React.FC<Props> = ({ onAuthError }) => {
  const [question, setQuestion] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [ratio, setRatio] = useState<AspectRatio>('3:4');
  const [type, setType] = useState<ManuscriptType>(ManuscriptType.BOTANICAL);
  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    error: null,
    imageUrl: null,
    prompt: '',
  });

  const handleGenerate = async () => {
    if (!question.trim()) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null }));

    const finalPrompt = `
      ${SYSTEM_PROMPT_PREFIX}
      Manuscript Folio Type: ${type}
      Subject matter description: ${MANUSCRIPT_DESCRIPTIONS[type]}
      User's Question (to be interpreted cryptically): "${question}"
      Constraint: The image must appear centuries old, with faded ink and stained parchment.
    `.trim();

    try {
      const url = await generateVoynichImage(finalPrompt, size, ratio);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        imageUrl: url,
        prompt: finalPrompt
      }));
    } catch (err: any) {
      if (err.message === 'API_KEY_ERROR' || err.message === 'BILLING_ERROR') {
        setState(prev => ({
          ...prev,
          isGenerating: false,
          error: err.message === 'BILLING_ERROR' 
            ? "Your project is not correctly linked to a paid billing account. Gemini 3 Pro requires a pay-as-you-go project."
            : "API Key identification failed. Please re-select your key."
        }));
        // Small delay to let user see the error before resetting
        setTimeout(() => onAuthError(), 3000);
      } else {
        setState(prev => ({
          ...prev,
          isGenerating: false,
          error: err.message || "The stars are not aligned. Try again later."
        }));
      }
    }
  };

  const downloadImage = () => {
    if (!state.imageUrl) return;
    const link = document.createElement('a');
    link.href = state.imageUrl;
    link.download = `voynich-oracle-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <section className="bg-white/50 border-2 border-[#2c1810]/20 p-6 md:p-8 shadow-inner">
        <label className="block text-2xl mb-4 font-bold" style={{ fontFamily: 'IM Fell English SC' }}>
          Consult the Manuscript
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What mystery do you seek to unveil? (e.g., 'Will my harvest be bountiful?')"
          className="w-full h-32 p-4 bg-[#fdfaf5] border border-[#2c1810]/30 text-xl font-serif focus:ring-2 focus:ring-[#2c1810]/20 focus:outline-none placeholder:italic"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-[#2c1810]/60">Folio Category</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as ManuscriptType)}
              className="w-full p-2 bg-transparent border-b-2 border-[#2c1810]/20 font-serif"
            >
              {Object.values(ManuscriptType).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-[#2c1810]/60">Incantation Size</label>
            <div className="flex gap-2">
              {(['1K', '2K', '4K'] as ImageSize[]).map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`flex-1 py-1 border-2 transition-all font-serif ${size === s ? 'bg-[#2c1810] text-[#f4eee0] border-[#2c1810]' : 'border-[#2c1810]/20 text-[#2c1810]/60 hover:border-[#2c1810]/40'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2 text-[#2c1810]/60">Scroll Ratio</label>
            <select
              value={ratio}
              onChange={(e) => setRatio(e.target.value as AspectRatio)}
              className="w-full p-2 bg-transparent border-b-2 border-[#2c1810]/20 font-serif"
            >
              <option value="1:1">Square (1:1)</option>
              <option value="3:4">Portrait (3:4)</option>
              <option value="9:16">Scroll (9:16)</option>
              <option value="4:3">Landscape (4:3)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={state.isGenerating || !question.trim()}
          className="w-full mt-8 bg-[#2c1810] text-[#f4eee0] py-4 text-2xl font-bold uppercase tracking-[0.2em] shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#4a3427] transition-all"
          style={{ fontFamily: 'IM Fell English SC' }}
        >
          {state.isGenerating ? 'Communing with the Past...' : 'Inscribe My Future'}
        </button>
      </section>

      {/* Result Section */}
      {state.isGenerating && (
        <div className="flex flex-col items-center justify-center py-20 animate-pulse">
          <div className="w-16 h-16 border-4 border-t-[#2c1810] border-[#2c1810]/10 rounded-full animate-spin mb-4"></div>
          <p className="text-[#2c1810] italic">Mixing pigments and preparing vellum...</p>
        </div>
      )}

      {state.error && (
        <div className="p-6 bg-red-50 border-2 border-red-200 text-red-800 text-center font-serif italic">
          <p className="font-bold mb-2">A Cryptic Error Occurred:</p>
          <p>{state.error}</p>
        </div>
      )}

      {state.imageUrl && !state.isGenerating && (
        <div className="relative group animate-in fade-in zoom-in duration-1000">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative border-[12px] border-[#2c1810] shadow-2xl bg-[#f4eee0]">
            <img
              src={state.imageUrl}
              alt="Generated Voynich Folio"
              className="w-full h-auto grayscale-[15%] sepia-[15%] mix-blend-multiply"
            />
            <div className="absolute bottom-4 right-4 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
               <button
                onClick={downloadImage}
                className="bg-[#2c1810]/80 text-[#f4eee0] p-3 backdrop-blur-sm hover:bg-[#2c1810] transition-colors shadow-lg"
                title="Save Folio"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          </div>
          <div className="mt-4 p-4 text-[#2c1810]/60 text-center italic font-serif">
            "Written in the stars, inscribed on the soul."
          </div>
        </div>
      )}
    </div>
  );
};

export default Generator;
