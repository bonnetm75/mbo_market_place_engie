import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ChevronDown, 
  Brain, 
  Database, 
  FileText, 
  CheckCircle2, 
  Loader2,
  MessageSquare,
  Sparkles,
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';
import { ReasoningStep } from '../../services/api';
import { themeClasses, text } from '../../theme';

// =============================================================================
// Types & Interfaces
// =============================================================================

type StepStatus = 'pending' | 'streaming' | 'complete' | 'error';

interface ChainOfThoughtProps {
  steps: ReasoningStep[];
  reportSummary?: string;
  isLoading: boolean;
  isFinal: boolean;
}

// =============================================================================
// Animation Variants
// =============================================================================

const containerVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },
  exit: { 
    opacity: 0, 
    y: -10,
    transition: { duration: 0.2 }
  }
};

const stepVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  }
};

const checkmarkVariants: Variants = {
  hidden: { scale: 0, rotate: -180 },
  visible: { 
    scale: 1, 
    rotate: 0,
    transition: { type: "spring", stiffness: 200, damping: 15 }
  }
};

const contentVariants: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: { 
    opacity: 1, 
    height: 'auto',
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },
  exit: { 
    opacity: 0, 
    height: 0,
    transition: { duration: 0.2 }
  }
};

// =============================================================================
// Content Filtering
// =============================================================================

/**
 * Filters out meta-prompt content from step text.
 * The backend may include instructions for Genie that shouldn't be shown to users.
 */
const filterMetaPrompt = (content: string): string => {
  if (!content) return '';
  
  // Patterns to filter out (meta-prompt instructions)
  const metaPromptPatterns = [
    /IMPORTANT:\s*When generating SQL queries:[\s\S]*?(?=User question:|$)/gi,
    /Always SELECT \* or include ALL columns[\s\S]*?(?=User question:|$)/gi,
    /Return the complete row data[\s\S]*?(?=User question:|$)/gi,
    /The results will be used to display data product cards[\s\S]*?(?=User question:|$)/gi,
    /If filtering, ensure the WHERE clause[\s\S]*?(?=User question:|$)/gi,
    /1\.\s*Always SELECT[\s\S]*?4\.\s*If filtering[^\n]*/gi,
  ];
  
  let cleaned = content;
  
  // Remove meta-prompt patterns
  for (const pattern of metaPromptPatterns) {
    cleaned = cleaned.replace(pattern, '');
  }
  
  // Clean up "User question:" prefix and extract actual question
  cleaned = cleaned.replace(/^[\s\S]*?User question:\s*/i, '');
  
  // Clean up "Understanding:" prefix if it wraps meta-prompt content
  if (cleaned.startsWith('Understanding:')) {
    cleaned = cleaned.replace(/^Understanding:\s*/i, '');
  }
  
  // Clean up multiple newlines
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n').trim();
  
  return cleaned || content; // Fall back to original if cleaning removes everything
};

// =============================================================================
// Utility Hooks
// =============================================================================

const useCopyToClipboard = () => {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return true;
    } catch {
      return false;
    }
  }, []);

  return { copied, copy };
};

// =============================================================================
// Sub-Components
// =============================================================================

// CSS for animations
const PulseStyle = () => (
  <style>{`
    @keyframes pulse-bg {
      0%, 100% { background-color: rgba(59, 130, 246, 0.05); }
      50% { background-color: rgba(59, 130, 246, 0.1); }
    }
    .animate-pulse-bg {
      animation: pulse-bg 2s ease-in-out infinite;
    }
    @keyframes pulse-border {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .animate-pulse-border {
      animation: pulse-border 1.5s ease-in-out infinite;
    }
  `}</style>
);

const SkeletonLoader: React.FC = () => (
  <div className="animate-pulse space-y-2">
    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
  </div>
);

const getStepIcon = (type: string) => {
  switch (type) {
    case 'thinking': return Brain;
    case 'query': return Database;
    case 'sub_question': return MessageSquare;
    case 'report': return FileText;
    default: return Sparkles;
  }
};

const getStepStatus = (step: ReasoningStep, isFinal: boolean): StepStatus => {
  if (isFinal) return 'complete';
  if (step.status === 'completed') return 'complete';
  if (step.status === 'running') return 'streaming';
  // 'pending' status from API maps to 'pending' in our UI
  return 'pending';
};

interface StepIndicatorProps {
  status: StepStatus;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ status }) => {
  const baseClasses = "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0";

  switch (status) {
    case 'complete':
      return (
        <motion.div 
          className={`${baseClasses} bg-emerald-500`}
          variants={checkmarkVariants}
          initial="hidden"
          animate="visible"
        >
          <Check className="w-3.5 h-3.5 text-white" />
        </motion.div>
      );
    case 'streaming':
      return (
        <div className={`${baseClasses} bg-blue-500`}>
          <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
        </div>
      );
    case 'error':
      return (
        <div className={`${baseClasses} bg-red-500`}>
          <AlertCircle className="w-3.5 h-3.5 text-white" />
        </div>
      );
    default: // pending
      return (
        <div className={`${baseClasses} bg-slate-300 dark:bg-slate-600`}>
          <div className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-pulse" />
        </div>
      );
  }
};

interface ChainOfThoughtStepProps {
  step: ReasoningStep;
  index: number;
  isLast: boolean;
  isFinal: boolean;
}

const ChainOfThoughtStep: React.FC<ChainOfThoughtStepProps> = ({ 
  step, 
  index, 
  isLast, 
  isFinal
}) => {
  const Icon = getStepIcon(step.type);
  const status = getStepStatus(step, isFinal);
  const { copied, copy } = useCopyToClipboard();
  const [isHovered, setIsHovered] = useState(false);

  // Filter out meta-prompt from title and content
  const cleanTitle = useMemo(() => filterMetaPrompt(step.title), [step.title]);
  const cleanContent = useMemo(() => filterMetaPrompt(step.content || ''), [step.content]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    copy(cleanTitle + (cleanContent ? `\n${cleanContent}` : ''));
  };

  // Border color based on status
  const borderColor = useMemo(() => {
    switch (status) {
      case 'streaming': return 'border-l-blue-500';
      case 'complete': return 'border-l-emerald-500';
      case 'error': return 'border-l-red-500';
      default: return 'border-l-slate-300 dark:border-l-slate-600';
    }
  }, [status]);

  return (
    <motion.div
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="listitem"
      aria-label={`Step ${index + 1}: ${step.title}`}
    >
      {/* Connecting line */}
      {!isLast && (
        <div 
          className="absolute left-3 top-8 w-0.5 h-[calc(100%-16px)] bg-slate-200 dark:bg-slate-700"
          aria-hidden="true"
        />
      )}

      {/* Step content */}
      <div 
        className={themeClasses(
          "relative flex gap-3 p-3 rounded-lg transition-all duration-200",
          "border-l-[3px]",
          borderColor,
          status === 'streaming' && "animate-pulse-bg",
          isHovered && status !== 'streaming' && "bg-slate-50 dark:bg-slate-800/50"
        )}
      >
        {/* Pulsing border animation for streaming */}
        {status === 'streaming' && (
          <div
            className="absolute left-0 top-0 w-[3px] h-full bg-blue-500 rounded-l animate-pulse-border"
            aria-hidden="true"
          />
        )}

        {/* Status indicator */}
        <StepIndicator status={status} />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <Icon className={themeClasses(
              "w-4 h-4 flex-shrink-0",
              status === 'complete' ? "text-emerald-500" : 
              status === 'streaming' ? "text-blue-500" :
              status === 'error' ? "text-red-500" : "text-slate-400"
            )} />
            <span className={themeClasses(
              "text-sm font-semibold truncate",
              status === 'streaming' ? "text-blue-600 dark:text-blue-400" : text.dashboard.datasetTitle
            )}>
              {status === 'pending' ? (
                <SkeletonLoader />
              ) : (
                cleanTitle
              )}
            </span>
          </div>

          {/* Content (if available and not empty after filtering) */}
          {cleanContent && status !== 'pending' && (
            <p className={themeClasses(
              "text-xs mt-1 line-clamp-2",
              text.dashboard.datasetMuted
            )}>
              {cleanContent}
            </p>
          )}
        </div>

        {/* Copy button */}
        <AnimatePresence>
          {isHovered && status === 'complete' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleCopy}
              className={themeClasses(
                "absolute top-2 right-2 p-1.5 rounded-md transition-colors",
                "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600",
                "text-slate-500 dark:text-slate-400"
              )}
              aria-label={copied ? "Copied!" : "Copy step content"}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// =============================================================================
// Main Component
// =============================================================================

export const ChainOfThought: React.FC<ChainOfThoughtProps> = ({
  steps,
  isLoading,
  isFinal
}) => {
  const [isOpen, setIsOpen] = useState(true);

  // Auto-collapse when final result is received
  useEffect(() => {
    if (isFinal && !isLoading) {
      const timer = setTimeout(() => setIsOpen(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isFinal, isLoading]);

  // Filter out report steps
  const displaySteps = useMemo(() => 
    steps.filter(step => step.type !== 'report'),
    [steps]
  );

  if (displaySteps.length === 0 && !isLoading) return null;

  const totalSteps = displaySteps.length;
  const completedSteps = displaySteps.filter(s => s.status === 'completed').length;
  
  const headerText = isLoading && !isFinal 
    ? `Thinking... (${completedSteps}/${totalSteps || '?'})`
    : `Completed ${totalSteps} step${totalSteps !== 1 ? 's' : ''}`;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={themeClasses(
        "rounded-xl overflow-hidden mb-6",
        "bg-white dark:bg-slate-800",
        "border border-slate-200 dark:border-slate-700",
        "shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50"
      )}
      role="region"
      aria-label="AI Reasoning Chain"
    >
      {/* Inject pulse animation styles */}
      <PulseStyle />
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className={themeClasses(
          "w-full flex items-center justify-between px-4 py-3.5",
          "hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        )}
        aria-expanded={isOpen}
        aria-controls="chain-of-thought-content"
      >
        <div className="flex items-center gap-3">
          {/* Animated icon */}
          <div className={themeClasses(
            "w-9 h-9 rounded-lg flex items-center justify-center",
            "bg-gradient-to-br from-[#00AAFF] to-[#23D2B5]",
            "shadow-md shadow-blue-500/20"
          )}>
            {isLoading && !isFinal ? (
              <Loader2 className="w-4.5 h-4.5 text-white animate-spin" />
            ) : (
              <motion.div
                variants={checkmarkVariants}
                initial="hidden"
                animate="visible"
              >
                <CheckCircle2 className="w-4.5 h-4.5 text-white" />
              </motion.div>
            )}
          </div>
          
          <div className="text-left">
            <span className={themeClasses("text-sm font-bold", text.dashboard.datasetTitle)}>
              AI Research
            </span>
            <span className={themeClasses(
              "text-xs ml-2 font-medium",
              isLoading && !isFinal ? "text-blue-500" : "text-emerald-500"
            )}>
              {headerText}
            </span>
          </div>
        </div>

        {/* Progress bar (during loading) */}
        {isLoading && !isFinal && totalSteps > 0 && (
          <div className="hidden sm:flex items-center gap-2 mr-4">
            <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(completedSteps / totalSteps) * 100}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </div>
        )}

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="chain-of-thought-content"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-1" role="list">
              {displaySteps.map((step, index) => (
                <ChainOfThoughtStep
                  key={`${step.type}-${index}`}
                  step={step}
                  index={index}
                  isLast={index === displaySteps.length - 1}
                  isFinal={isFinal}
                />
              ))}

              {/* Loading placeholder */}
              {isLoading && displaySteps.length === 0 && (
                <motion.div 
                  className="flex items-center gap-3 py-4 px-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
                  </div>
                  <span className={themeClasses("text-sm font-medium", text.dashboard.datasetMuted)}>
                    Initializing deep research...
                  </span>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ChainOfThought;
