import { ArrowLeft, Skull, Zap, AlertTriangle, Settings } from 'lucide-react';
import { Message, UserStats, AppMode } from '../types';
import ChatInterface from './ChatInterface';

interface ArenaProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  stats: UserStats;
  onBack: () => void;
  onPanicMode: () => void;
  isTyping: boolean;
  onSettings: () => void;
}

export default function Arena({
  messages,
  onSendMessage,
  stats,
  onBack,
  onPanicMode,
  isTyping,
  onSettings,
}: ArenaProps) {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <header className="bg-gray-900 border-b border-green-500/30 shadow-lg shadow-green-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-green-500/10 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-green-500" />
              </button>
              <h1 className="text-xl font-bold text-green-500 font-mono">
                &gt; THE_ARENA
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={onSettings}
                className="p-2 hover:bg-green-500/10 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-green-500" />
              </button>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-green-500" />
                  <div className="text-right">
                    <p className="text-xs text-green-600 font-mono">XP</p>
                    <p className="text-sm font-bold text-green-400 font-mono">
                      {stats.xp.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Skull className="w-5 h-5 text-green-500" />
                  <div className="text-right">
                    <p className="text-xs text-green-600 font-mono">Bosses</p>
                    <p className="text-sm font-bold text-green-400 font-mono">
                      {stats.bossesDefeated}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={onPanicMode}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-sm transition-all duration-200 flex items-center space-x-2 shadow-lg shadow-red-500/50 animate-pulse"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>SUIT UP</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 mb-6 shadow-lg border border-green-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-500/5 rounded-full -ml-12 -mb-12"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-bold font-mono mb-1">
                  [ ACTIVE_MISSION ]
                </p>
                <h2 className="text-2xl font-bold text-green-400 font-mono">
                  HOSTILE_NEGOTIATION.exe
                </h2>
              </div>
              <div className="bg-green-500/20 backdrop-blur-sm rounded-xl px-4 py-2 border border-green-500/50">
                <p className="text-xs text-green-600 font-mono">THREAT_LEVEL</p>
                <p className="text-lg font-bold text-green-400 font-mono">HIGH</p>
              </div>
            </div>
            <p className="text-green-500/80 mt-4 text-sm leading-relaxed font-mono">
              &gt; Target identified: Aggressive negotiator detected. Initiate
              combat protocols. Exploit weaknesses. Dominate the conversation.
              Victory condition: Secure maximum gains.
            </p>
          </div>
        </div>

        <div className="bg-gray-900 rounded-2xl shadow-lg border border-green-500/30 h-[calc(100vh-340px)] flex flex-col overflow-hidden">
          <div className="bg-black border-b border-green-500/30 p-2 flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <p className="text-xs text-green-500 font-mono">
              terminal@theloop:~$
            </p>
          </div>
          <ChatInterface
            messages={messages}
            onSendMessage={onSendMessage}
            placeholder="> Type command..."
            theme="arena"
            isTyping={isTyping}
          />
        </div>
      </main>
    </div>
  );
}
