import { useState, useCallback, useEffect } from 'react';
import Landing from './components/Landing';
import Academy from './components/Academy';
import Arena from './components/Arena';
import SettingsModal from './components/SettingsModal';
import { AppMode, Message, UserStats } from './types';
import { callGeminiAPI } from './utils/gemini';

function App() {
  const [mode, setMode] = useState<AppMode>('landing');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [showSettings, setShowSettings] = useState(false);
  const [stats] = useState<UserStats>({
    influencePoints: 1250,
    rank: 'Negotiator',
    xp: 8420,
    bossesDefeated: 7,
  });

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
  };

  const handleSendMessage = useCallback(
    (text: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        text,
        sender: 'user',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      const getResponse = async () => {
        try {
          const response = await callGeminiAPI(
            text,
            apiKey,
            mode as 'academy' | 'arena'
          );

          const systemMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: response,
            sender: 'system',
            timestamp: new Date(),
          };

          setMessages((prev) => [...prev, systemMessage]);
        } catch (error) {
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text:
              error instanceof Error
                ? error.message
                : 'Failed to get response from AI',
            sender: 'system',
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, errorMessage]);
        } finally {
          setIsTyping(false);
        }
      };

      getResponse();
    },
    [mode, apiKey]
  );

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    setMessages([]);
    setIsTyping(false);

    if (newMode !== 'landing') {
      setTimeout(() => {
        const welcomeMessage: Message = {
          id: Date.now().toString(),
          text:
            newMode === 'academy'
              ? "Welcome to The Academy. I'm here to help you develop your professional communication skills. Let's begin with your salary negotiation scenario. How would you like to start?"
              : '> SYSTEM_ONLINE. Welcome to The Arena, warrior. Your mission: Master the art of social combat. Hostile entities detected. Engage when ready.',
          sender: 'system',
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
      }, 300);
    }
  };

  const handlePanicMode = () => {
    handleModeChange('academy');
  };

  const handleBack = () => {
    handleModeChange('landing');
  };

  return (
    <div className="transition-all duration-300">
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      {mode === 'landing' && <Landing onSelectMode={handleModeChange} />}
      {mode === 'academy' && (
        <Academy
          messages={messages}
          onSendMessage={handleSendMessage}
          stats={stats}
          onBack={handleBack}
          isTyping={isTyping}
          onSettings={() => setShowSettings(true)}
        />
      )}
      {mode === 'arena' && (
        <Arena
          messages={messages}
          onSendMessage={handleSendMessage}
          stats={stats}
          onBack={handleBack}
          onPanicMode={handlePanicMode}
          isTyping={isTyping}
          onSettings={() => setShowSettings(true)}
        />
      )}
    </div>
  );
}

export default App;
