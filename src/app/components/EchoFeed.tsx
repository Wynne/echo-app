import { useState } from 'react';
import { motion } from 'motion/react';
import { EyeOff, AlertCircle } from 'lucide-react';

export interface Story {
  id: string;
  text: string;
  echoes: number;
  timestamp: Date;
  isHidden?: boolean;
}

interface StoryCardProps {
  story: Story;
  onEcho: (id: string) => void;
  onHide: (id: string) => void;
  hasEchoed: boolean;
}

function StoryCard({ story, onEcho, onHide, hasEchoed }: StoryCardProps) {
  const [isEchoing, setIsEchoing] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleEcho = () => {
    setIsEchoing(true);
    onEcho(story.id);
    
    setTimeout(() => {
      setIsEchoing(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-white border border-neutral-200 rounded-sm p-8 mb-6 cursor-pointer group"
      onClick={handleEcho}
      onContextMenu={(e) => {
        e.preventDefault();
        setShowActions(!showActions);
      }}
      whileHover={{ 
        scale: hasEchoed ? 1 : 1.01,
        borderColor: hasEchoed ? undefined : 'rgba(0,0,0,0.2)'
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Echo ripple effect */}
      {isEchoing && (
        <>
          <motion.div
            className="absolute inset-0 border-2 border-neutral-400 rounded-sm pointer-events-none"
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute inset-0 bg-neutral-100 rounded-sm pointer-events-none"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </>
      )}

      {/* Story text */}
      <p 
        className="mb-6 relative z-10 text-[#787373]"
        style={{ 
          fontFamily: 'Lora, serif',
          fontSize: '1.125rem',
          lineHeight: 1.8
        }}
      >
        {story.text}
      </p>

      {/* Echo count */}
      <div className="flex items-center justify-between relative z-10">
        <motion.span 
          className={`text-neutral-400 ${hasEchoed ? 'text-neutral-600' : ''}`}
          style={{ fontFamily: 'Lora, serif', fontSize: '0.875rem' }}
          animate={{ scale: isEchoing ? [1, 1.1, 1] : 1 }}
        >
          {story.echoes} {story.echoes === 1 ? 'echo' : 'echoes'}
        </motion.span>

        {/* Actions button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowActions(!showActions);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-neutral-600"
          aria-label="Story actions"
        >
          •••
        </button>
      </div>

      {/* Actions menu */}
      {showActions && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 right-4 bg-white border border-neutral-200 rounded-sm shadow-lg p-2 z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => {
              onHide(story.id);
              setShowActions(false);
            }}
            className="flex items-center gap-2 px-4 py-2 text-neutral-600 hover:bg-neutral-50 rounded-sm w-full"
            style={{ fontFamily: 'Lora, serif', fontSize: '0.875rem' }}
          >
            <EyeOff className="w-4 h-4" />
            Hide
          </button>
          <button
            onClick={() => {
              // In a real app, this would report to moderation
              onHide(story.id);
              setShowActions(false);
            }}
            className="flex items-center gap-2 px-4 py-2 text-neutral-600 hover:bg-neutral-50 rounded-sm w-full"
            style={{ fontFamily: 'Lora, serif', fontSize: '0.875rem' }}
          >
            <AlertCircle className="w-4 h-4" />
            Report
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

interface EchoFeedProps {
  stories: Story[];
  onEcho: (id: string) => void;
  onHide: (id: string) => void;
  onRelease: () => void;
  echoedStories: Set<string>;
}

export function EchoFeed({ stories, onEcho, onHide, onRelease, echoedStories }: EchoFeedProps) {
  return (
    <div className="min-h-screen bg-[#fafaf9] py-16 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 
            className="text-neutral-800 mb-4"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '3rem',
              fontWeight: 400,
              letterSpacing: '0.02em'
            }}
          >
            Echo
          </h1>
          <p 
            className="text-neutral-500 mb-8"
            style={{ 
              fontFamily: 'Lora, serif',
              fontSize: '1rem',
              fontStyle: 'italic'
            }}
          >
            Small truths, shared tenderly
          </p>
          
          {/* Release button */}
          <motion.button
            onClick={onRelease}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 border-2 border-neutral-800 text-neutral-800 rounded-sm hover:bg-neutral-50 transition-colors"
            style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '1rem',
              letterSpacing: '0.05em'
            }}
          >
            Release Your Truth
          </motion.button>
        </motion.div>

        {/* Stories feed */}
        <div className="space-y-0">
          {stories
            .filter(story => !story.isHidden)
            .map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <StoryCard
                  story={story}
                  onEcho={onEcho}
                  onHide={onHide}
                  hasEchoed={echoedStories.has(story.id)}
                />
              </motion.div>
            ))}
        </div>

        {/* Infinite scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          className="text-center py-12 text-neutral-400"
          style={{ fontFamily: 'Lora, serif', fontSize: '0.875rem' }}
        >
          Scroll for more stories...
        </motion.div>
      </div>
    </div>
  );
}