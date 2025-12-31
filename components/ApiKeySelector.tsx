
import React, { useState } from 'react';

interface Props {
  onKeySelected: () => void;
}

const ApiKeySelector: React.FC<Props> = ({ onKeySelected }) => {
  const [showTroubleshoot, setShowTroubleshoot] = useState(false);

  const handleSelectKey = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    onKeySelected();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#f4eee0] border-4 border-[#2c1810] p-8 max-w-lg w-full shadow-2xl relative my-8">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-900 via-amber-600 to-blue-900 opacity-70"></div>
        
        <h2 className="text-4xl font-bold mb-6 text-[#2c1810] text-center" style={{ fontFamily: 'IM Fell English SC' }}>
          Summoning the Pro Oracle
        </h2>
        
        <div className="space-y-6 text-[#4a3427] mb-8">
          <p className="text-lg leading-relaxed text-center italic border-b border-[#2c1810]/10 pb-4">
            The Oracle requires a connection to a <strong>Paid Project</strong>. If you see a "Free Tier" badge in AI Studio, the connection is incomplete.
          </p>
          
          <div className="space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-[#2c1810]/60 text-center">The Upgrade Ritual:</h3>
            <div className="bg-[#2c1810]/5 p-4 rounded border border-[#2c1810]/10 space-y-4 font-serif text-sm">
              <div className="flex gap-3">
                <span className="bg-[#2c1810] text-white w-5 h-5 flex items-center justify-center rounded-full shrink-0 text-[10px]">1</span>
                <p>Go to <a href="https://aistudio.google.com/app/settings/billing" target="_blank" className="font-bold underline text-blue-900">AI Studio Billing Settings</a>.</p>
              </div>
              <div className="flex gap-3">
                <span className="bg-[#2c1810] text-white w-5 h-5 flex items-center justify-center rounded-full shrink-0 text-[10px]">2</span>
                <p>Find project <strong>voynich-oracle-98081</strong>. If it says "Free tier", click the <strong>"Upgrade"</strong> or <strong>"Edit"</strong> button next to it.</p>
              </div>
              <div className="flex gap-3">
                <span className="bg-[#2c1810] text-white w-5 h-5 flex items-center justify-center rounded-full shrink-0 text-[10px]">3</span>
                <p>Confirm the link to your billing account. The badge should change to <strong>"Paid tier"</strong>.</p>
              </div>
              <div className="flex gap-3">
                <span className="bg-[#2c1810] text-white w-5 h-5 flex items-center justify-center rounded-full shrink-0 text-[10px]">4</span>
                <p>Return here and click the button below to re-select your key.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleSelectKey}
            className="w-full bg-[#2c1810] text-[#f4eee0] py-5 px-6 rounded-none hover:bg-[#4a3427] transition-all font-bold text-xl uppercase tracking-[0.25em] shadow-xl active:scale-95"
          >
            Select API Key
          </button>
          
          <button 
            onClick={() => setShowTroubleshoot(!showTroubleshoot)}
            className="w-full text-center text-[#2c1810]/60 hover:text-[#2c1810] text-xs font-bold uppercase tracking-widest py-2"
          >
            {showTroubleshoot ? "Hide Details" : "Why does it still say 'Free tier'?"}
          </button>

          {showTroubleshoot && (
            <div className="p-4 bg-amber-50 border border-amber-200 text-xs space-y-2 font-serif text-amber-900 animate-in fade-in slide-in-from-top-2">
              <p className="font-bold">The Syncing Paradox:</p>
              <p>Google Cloud and Google AI Studio don't always sync instantly. After enabling billing in Cloud Console, you <strong>must</strong> visit the AI Studio Billing tab to "Finish the connection."</p>
              <p>If you see your project in the 'Import' list with a 'Free tier' label, check the checkbox and click 'Import', then look for an 'Upgrade' option on the main Billing page of AI Studio.</p>
            </div>
          )}

          <p className="text-center pt-4">
            <a
              href="https://ai.google.dev/gemini-api/docs/billing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b4513] hover:underline text-xs font-semibold italic opacity-70"
            >
              Consult the scrolls of Billing Documentation
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiKeySelector;
