import React from 'react';
import WandIcon from './icons/WandIcon';
import XMarkIcon from './icons/XMarkIcon';

interface AIAssistantPanelProps {
  explanation: string;
  isLoading: boolean;
  isOpenOnMobile: boolean;
  onClose: () => void;
}

const AIAssistantPanel: React.FC<AIAssistantPanelProps> = ({ explanation, isLoading, isOpenOnMobile, onClose }) => {
  return (
    <div
      className={`
        bg-gray-900 flex flex-col transition-transform duration-300 ease-in-out
        fixed inset-y-0 right-0 z-30 w-11/12 max-w-sm p-4
        transform ${isOpenOnMobile ? 'translate-x-0' : 'translate-x-full'}
        md:relative md:inset-auto md:z-auto md:w-1/4 md:max-w-none md:translate-x-0 md:border-l md:border-gray-800
      `}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <WandIcon className="w-6 h-6 text-purple-400" />
          <h2 className="text-lg font-semibold text-gray-200">AI Assistant</h2>
        </div>
        <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="bg-gray-800 rounded-md p-4 flex-grow overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
          </div>
        ) : explanation ? (
          <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{explanation}</p>
        ) : (
          <div className="text-center text-gray-500 h-full flex flex-col justify-center">
             <p>The AI will provide an explanation of the generated code here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistantPanel;
