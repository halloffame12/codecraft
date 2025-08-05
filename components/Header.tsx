import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import SparklesIcon from './icons/SparklesIcon';
import PencilSquareIcon from './icons/PencilSquareIcon';
import ChatBubbleBottomCenterTextIcon from './icons/ChatBubbleBottomCenterTextIcon';

interface HeaderProps {
  onExport: () => void;
  isExportDisabled: boolean;
  onTogglePanel: (panel: 'prompt' | 'ai') => void;
}

const Header: React.FC<HeaderProps> = ({ onExport, isExportDisabled, onTogglePanel }) => {
  return (
    <header className="bg-gray-900 border-b border-gray-800 p-3 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        {/* Mobile: Prompt Panel Toggle */}
        <button onClick={() => onTogglePanel('prompt')} className="p-2 md:hidden rounded-md hover:bg-gray-700 transition-colors">
          <PencilSquareIcon className="w-6 h-6" />
        </button>
        {/* Desktop: Logo and Title */}
        <div className="hidden md:flex items-center gap-3">
          <SparklesIcon className="w-7 h-7 text-indigo-400" />
          <h1 className="text-2xl font-bold text-gray-50 tracking-wider">CodeCraft AI</h1>
        </div>
      </div>

      {/* Mobile: Centered Title */}
      <div className="md:hidden">
         <h1 className="text-xl font-bold text-gray-50 tracking-wide">CodeCraft AI</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Export Button */}
        <button
          onClick={onExport}
          disabled={isExportDisabled}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
        >
          <DownloadIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Export</span>
        </button>
        {/* Mobile: AI Panel Toggle */}
        <button onClick={() => onTogglePanel('ai')} className="p-2 md:hidden rounded-md hover:bg-gray-700 transition-colors">
          <ChatBubbleBottomCenterTextIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
