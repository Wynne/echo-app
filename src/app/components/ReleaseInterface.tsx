import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const prompts = [
  "What truth have you been carrying alone?",
  "What small moment of joy are you holding onto?",
  "What do you wish you could tell someone?",
  "What made you believe in people again?",
  "What do you need to let go of?",
  "What unexpected thing made you smile today?",
  "What are you quietly proud of?",
  "What tiny act of kindness changed something in you?",
  "What do you hope someone knows about you?",
  "What made you feel less alone recently?",
  "What are you learning to love about yourself?",
  "What small thing are you grateful for right now?"
];

interface ReleaseInterfaceProps {
  onRelease: (text: string) => void;
  onClose: () => void;
}

export function ReleaseInterface({ onRelease, onClose }: ReleaseInterfaceProps) {
  const [text, setText] = useState('');
  const [promptIndex] = useState(Math.floor(Math.random() * prompts.length));
  const [isPressed, setIsPressed] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const [isReleasing, setIsReleasing] = useState(false);
  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const handlePressStart = () => {
    if (!text.trim()) return;
    
    setIsPressed(true);
    setPressProgress(0);

    // Update progress smoothly
    progressIntervalRef.current = setInterval(() => {
      setPressProgress(prev => {
        if (prev >= 100) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          return 100;
        }
        return prev + 2; // 50 updates over 2 seconds
      });
    }, 40);

    // Trigger release after 2 seconds
    pressTimerRef.current = setTimeout(() => {
      handleRelease();
    }, 2000);
  };

  const handlePressEnd = () => {
    setIsPressed(false);
    setPressProgress(0);
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
  };

  const handleRelease = () => {
    setIsReleasing(true);
    // Wait for animation to complete before calling onRelease
    setTimeout(() => {
      onRelease(text);
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) clearTimeout(pressTimerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center px-6 relative">
      <button
        onClick={onClose}
        className="absolute top-8 right-8 text-neutral-400 hover:text-neutral-600 transition-colors"
        style={{ fontFamily: 'Lora, serif' }}
      >
        Close
      </button>

      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {!isReleasing ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12"
            >
              {/* Prompt */}
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-neutral-600 text-center italic"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  lineHeight: 1.6
                }}
              >
                {prompts[promptIndex]}
              </motion.h2>

              {/* Text Input */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Write your truth here..."
                  className="w-full h-64 bg-white border border-neutral-200 rounded-sm p-6 resize-none focus:outline-none focus:ring-2 focus:ring-neutral-300 transition-all"
                  style={{ 
                    fontFamily: 'Lora, serif',
                    fontSize: '1.125rem',
                    lineHeight: 1.8
                  }}
                  autoFocus
                />
              </motion.div>

              {/* Long Press Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center"
              >
                <div className="relative">
                  <button
                    onMouseDown={handlePressStart}
                    onMouseUp={handlePressEnd}
                    onMouseLeave={handlePressEnd}
                    onTouchStart={handlePressStart}
                    onTouchEnd={handlePressEnd}
                    disabled={!text.trim()}
                    className={`
                      relative px-12 py-4 rounded-sm border-2 transition-all overflow-hidden
                      ${text.trim() 
                        ? 'border-neutral-800 text-neutral-800 hover:bg-neutral-50 cursor-pointer' 
                        : 'border-neutral-300 text-neutral-300 cursor-not-allowed'}
                    `}
                    style={{ 
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1.125rem',
                      letterSpacing: '0.05em'
                    }}
                  >
                    <span className="relative z-10">
                      {isPressed ? 'Hold...' : 'Release'}
                    </span>
                    {/* Progress indicator */}
                    {isPressed && (
                      <motion.div
                        className="absolute inset-0 bg-neutral-200"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: pressProgress / 100 }}
                        style={{ transformOrigin: 'left' }}
                        transition={{ duration: 0.04, ease: 'linear' }}
                      />
                    )}
                  </button>
                  
                  {text.trim() && !isPressed && (
                    <p 
                      className="absolute -bottom-8 left-0 right-0 text-center text-neutral-400 text-sm"
                      style={{ fontFamily: 'Lora, serif' }}
                    >
                      Hold for 2 seconds to release
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* Dissolve Animation */
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ 
                opacity: 0,
                y: -50,
                scale: 0.9,
                filter: 'blur(10px)'
              }}
              transition={{ 
                duration: 2,
                ease: [0.43, 0.13, 0.23, 0.96]
              }}
              className="bg-white border border-neutral-200 rounded-sm p-8"
              style={{ 
                fontFamily: 'Lora, serif',
                fontSize: '1.125rem',
                lineHeight: 1.8
              }}
            >
              {text}
            </motion.div>
          )}
        </AnimatePresence>

        {isReleasing && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center text-neutral-500 mt-12"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.25rem',
              fontStyle: 'italic'
            }}
          >
            Your truth has been released...
          </motion.p>
        )}
      </div>
    </div>
  );
}