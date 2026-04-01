import { useState, useEffect } from 'react';
import { ReleaseInterface } from './components/ReleaseInterface';
import { EchoFeed, Story } from './components/EchoFeed';

// Mock data for initial stories
const generateMockStories = (): Story[] => {
  const stories = [
    "I'm terrified of becoming my parents, yet I see their patterns emerging in me every day.",
    "A stranger held the door for me and said 'take your time' when I was struggling with my bags. I cried in the parking lot.",
    "I said I forgave them, but the truth is I'm still carrying the weight of what they did.",
    "My neighbor leaves fresh tomatoes on my doorstep every week and we've never even spoken. It's the gentlest friendship I've ever had.",
    "Sometimes I don't recognize the person I've become to survive.",
    "I finally laughed at one of my dad's jokes and saw his whole face light up. I didn't realize how much he needed that.",
    "The barista remembered my order after I came in twice. It's been three years and I still go there just to be known.",
    "I'm exhausted from pretending everything is fine when it's been falling apart for months.",
    "My dog rested his head on my lap during a panic attack like he knew exactly what I needed. Animals understand us better than we understand ourselves.",
    "I bought myself flowers for the first time ever. No occasion, no reason. Just because I deserved them.",
    "The thing that scares me most isn't failure—it's succeeding and still feeling empty.",
    "I watched my grandmother teach my daughter to braid hair and realized I was watching love pass through generations.",
    "A coworker noticed I was having a hard day and left a chocolate bar on my desk with no note. Small kindnesses are everything.",
    "I know I should leave, but I'm more afraid of being alone than being unhappy.",
    "I finally finished the book I've been writing in secret for two years. No one knows yet, but I'm so proud of myself.",
    "I found a note from my younger self tucked in an old book. She was so hopeful. I'm trying to honor her.",
    "The version of me that people admire is the version I'm most tired of performing.",
    "My kid told me I'm their favorite person in the whole world. I hope I never forget what that felt like.",
    "I said 'I love you' first and they said it back. I can't believe I almost let fear stop me.",
    "The grief I carry isn't for what I lost, but for what I never had.",
    "I'm learning that rest isn't lazy. It's taken me 30 years to understand that my worth isn't tied to my productivity.",
    "Someone told me they think about something kind I did for them years ago. I had no idea I mattered like that.",
    "I don't know if I'm healing or just getting better at hiding the pain.",
    "I danced in my kitchen while making dinner and felt like myself for the first time in months.",
    "My best friend knows all my worst parts and still calls me every Sunday. That's love."
  ];

  return stories.map((text, index) => ({
    id: `story-${index}`,
    text,
    echoes: Math.floor(Math.random() * 150) + 10,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    isHidden: false
  }));
};

export default function App() {
  const [view, setView] = useState<'feed' | 'release'>('feed');
  const [stories, setStories] = useState<Story[]>([]);
  const [echoedStories, setEchoedStories] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Initialize with mock stories, randomized
    const mockStories = generateMockStories();
    const shuffled = [...mockStories].sort(() => Math.random() - 0.5);
    setStories(shuffled);
  }, []);

  const handleRelease = (text: string) => {
    // Add new story to feed
    const newStory: Story = {
      id: `story-${Date.now()}`,
      text,
      echoes: 0,
      timestamp: new Date(),
      isHidden: false
    };

    // Insert at random position to simulate "you can't track it"
    const randomIndex = Math.floor(Math.random() * stories.length);
    const newStories = [...stories];
    newStories.splice(randomIndex, 0, newStory);
    setStories(newStories);

    // Return to feed after brief delay
    setTimeout(() => {
      setView('feed');
    }, 500);
  };

  const handleEcho = (id: string) => {
    // Toggle echo state
    const isCurrentlyEchoed = echoedStories.has(id);
    
    if (isCurrentlyEchoed) {
      // Remove echo
      const newEchoedStories = new Set(echoedStories);
      newEchoedStories.delete(id);
      setEchoedStories(newEchoedStories);
      
      setStories(stories.map(story => 
        story.id === id 
          ? { ...story, echoes: story.echoes - 1 }
          : story
      ));
    } else {
      // Add echo
      setEchoedStories(new Set([...echoedStories, id]));
      
      setStories(stories.map(story => 
        story.id === id 
          ? { ...story, echoes: story.echoes + 1 }
          : story
      ));
    }
  };

  const handleHide = (id: string) => {
    setStories(stories.map(story =>
      story.id === id
        ? { ...story, isHidden: true }
        : story
    ));
  };

  return (
    <div className="size-full">
      {view === 'feed' ? (
        <EchoFeed
          stories={stories}
          onEcho={handleEcho}
          onHide={handleHide}
          onRelease={() => setView('release')}
          echoedStories={echoedStories}
        />
      ) : (
        <ReleaseInterface
          onRelease={handleRelease}
          onClose={() => setView('feed')}
        />
      )}
    </div>
  );
}