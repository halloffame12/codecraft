import React from 'react';
import SparklesIcon from './icons/SparklesIcon';
import XMarkIcon from './icons/XMarkIcon';

interface PromptPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  isOpenOnMobile: boolean;
  onClose: () => void;
}

const examplePrompts = [
  "A classic Snake game",
  "A brick breaker game like Arkanoid",
  "A top-down car driving on a road",
  "A simple platformer with one moving platform",
  "A clicker game where you earn points",
];

const PromptPanel: React.FC<PromptPanelProps> = ({ prompt, setPrompt, onGenerate, isLoading, isOpenOnMobile, onClose }) => {
  return (
    <div
      className={`
        bg-gray-900 flex flex-col transition-transform duration-300 ease-in-out
        fixed inset-y-0 left-0 z-30 w-11/12 max-w-sm p-4
        transform ${isOpenOnMobile ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:inset-auto md:z-auto md:w-1/4 md:max-w-none md:translate-x-0 md:border-r md:border-gray-800
      `}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-200">Game Idea</h2>
        <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
            <XMarkIcon className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex flex-col flex-grow overflow-y-auto">
        <p className="text-sm text-gray-400 mb-4">
          Describe the game you want to create. Be as specific as you like!
        </p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A simple pong game with a score counter"
          className="flex-grow bg-gray-800 border border-gray-700 rounded-md p-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow resize-none"
          rows={8}
        />
        
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Or try an example:</h3>
          <div className="flex flex-col gap-2">
              {examplePrompts.map((p) => (
                  <button 
                      key={p}
                      onClick={() => {
                        setPrompt(p);
                        if (isOpenOnMobile) onClose();
                      }}
                      className="text-left text-sm text-indigo-400 hover:text-indigo-300 hover:bg-gray-800 p-2 rounded-md transition-colors"
                  >
                      {p}
                  </button>
              ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          onGenerate();
          if (isOpenOnMobile) onClose();
        }}
        disabled={isLoading || !prompt}
        className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white font-bold rounded-md shadow-lg hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5" />
            Generate Game
          </>
        )}
      </button>
    </div>
  );
};

export default PromptPanel;
