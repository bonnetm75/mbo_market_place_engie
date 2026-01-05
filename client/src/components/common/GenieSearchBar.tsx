import { useState, useRef } from 'react';
import { Search, Send, MessageSquare, Hash, Brain } from 'lucide-react';

// Search Mode Type
export type SearchMode = 'classic' | 'semantic';

interface GenieSearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onSubmit: (query: string, mode: SearchMode) => void;
  placeholder?: string;
  searchMode?: SearchMode;
  onSearchModeChange?: (mode: SearchMode) => void;
  variant?: 'search' | 'chat'; // 'search' uses Search icon, 'chat' uses MessageSquare
}

// Search Mode Toggle Component - Following best practices from justinmind.com
const SearchModeToggle = ({ 
  mode, 
  onChange 
}: { 
  mode: SearchMode; 
  onChange: (mode: SearchMode) => void;
}) => {
  const isClassic = mode === 'classic';
  
  return (
    <div 
      className="relative flex items-center"
      role="group"
      aria-label="Search mode toggle"
    >
      {/* Toggle track - styled like iOS toggle */}
      <button
        type="button"
        role="switch"
        aria-checked={!isClassic}
        aria-label={isClassic ? "Keyword search mode. Click to switch to Smart search" : "Smart search mode. Click to switch to Keyword search"}
        onClick={() => onChange(isClassic ? 'semantic' : 'classic')}
        className={`
          relative flex items-center h-10 w-[88px] rounded-full p-1 cursor-pointer
          transition-all duration-300 ease-out
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AAFF] focus-visible:ring-offset-2
          ${isClassic 
            ? 'bg-slate-200' 
            : 'bg-gradient-to-r from-[#00AAFF] to-[#23D2B5]'
          }
        `}
      >
        {/* Sliding knob with icon */}
        <div 
          className={`
            absolute flex items-center justify-center
            w-8 h-8 bg-white rounded-full shadow-md
            transition-all duration-300 ease-out
            ${isClassic ? 'left-1' : 'left-[calc(100%-36px)]'}
          `}
        >
          {isClassic ? (
            <Hash className="w-4 h-4 text-slate-600" />
          ) : (
            <Brain className="w-4 h-4 text-[#00AAFF]" />
          )}
        </div>
        
        {/* Labels inside track */}
        <span 
          className={`
            absolute left-2.5 text-[10px] font-semibold uppercase tracking-wide
            transition-opacity duration-200
            ${isClassic ? 'opacity-0' : 'opacity-100 text-white'}
          `}
        >
          Smart
        </span>
        <span 
          className={`
            absolute right-2 text-[10px] font-semibold uppercase tracking-wide
            transition-opacity duration-200
            ${isClassic ? 'opacity-100 text-slate-500' : 'opacity-0'}
          `}
        >
          Basic
        </span>
      </button>
    </div>
  );
};

export const GenieSearchBar = ({
  value: controlledValue,
  onChange: controlledOnChange,
  onSubmit,
  placeholder = "Search ENGIE data products...",
  searchMode: controlledSearchMode,
  onSearchModeChange,
  variant = 'search'
}: GenieSearchBarProps) => {
  // Internal state for uncontrolled mode (value and search mode)
  const [internalValue, setInternalValue] = useState('');
  const [internalSearchMode, setInternalSearchMode] = useState<SearchMode>('classic');
  const inputRef = useRef<HTMLInputElement>(null);

  // Use controlled or internal state for value
  const isControlled = controlledValue !== undefined && controlledOnChange !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const handleValueChange = (newValue: string) => {
    if (isControlled && controlledOnChange) {
      controlledOnChange(newValue);
    } else {
      setInternalValue(newValue);
    }
  };

  // Use controlled or internal state for search mode
  const searchMode = controlledSearchMode ?? internalSearchMode;
  const handleSearchModeChange = (mode: SearchMode) => {
    if (onSearchModeChange) {
      onSearchModeChange(mode);
    } else {
      setInternalSearchMode(mode);
    }
  };

  const isTyping = value.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit(value, searchMode);
    }
  };

  const IconComponent = variant === 'chat' ? MessageSquare : Search;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute -inset-3 bg-white/40 rounded-3xl blur-2xl"></div>
        
        <form onSubmit={handleSubmit}>
          <div className="relative">
            {/* Background */}
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl"></div>
            
            <div className="relative flex items-center">
              {/* Left icon */}
              <div className="absolute left-5">
                <IconComponent className="w-6 h-6 text-[#00AAFF]" />
              </div>
              
              {/* Input */}
              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => handleValueChange(e.target.value)}
                placeholder={placeholder}
                className="w-full h-16 lg:h-18 pl-14 pr-36 bg-transparent text-slate-800 text-lg placeholder-slate-400 focus:outline-none transition-all rounded-2xl"
              />
              
              {/* Right side: Toggle + Submit */}
              <div className="absolute right-3 flex items-center space-x-2">
                {/* Search Mode Toggle */}
                <SearchModeToggle 
                  mode={searchMode} 
                  onChange={handleSearchModeChange} 
                />
                
                {/* Submit button - minimum 44px for touch targets */}
                <button
                  type="submit"
                  aria-label="Submit search"
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isTyping 
                      ? 'bg-gradient-to-r from-[#00AAFF] to-[#23D2B5] text-white shadow-lg scale-105' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GenieSearchBar;

