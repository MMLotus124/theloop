import { ArrowLeft, Award, TrendingUp, Settings } from 'lucide-react';
import { Message, UserStats, AppMode } from '../types';
import ChatInterface from './ChatInterface';

interface AcademyProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  stats: UserStats;
  onBack: () => void;
  isTyping: boolean;
  onSettings: () => void;
}

export default function Academy({
  messages,
  onSendMessage,
  stats,
  onBack,
  isTyping,
  onSettings,
}: AcademyProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-xl font-bold text-gray-900">The Academy</h1>
            </div>

            <div className="flex items-center space-x-6">
              <button
                onClick={onSettings}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <div className="text-right">
                  <p className="text-xs text-gray-500">Influence Points</p>
                  <p className="text-sm font-bold text-gray-900">
                    {stats.influencePoints.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-blue-600" />
                <div className="text-right">
                  <p className="text-xs text-gray-500">Rank</p>
                  <p className="text-sm font-bold text-gray-900">{stats.rank}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mb-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-semibold mb-1">
                Current Scenario
              </p>
              <h2 className="text-2xl font-bold text-white">
                Salary Negotiation
              </h2>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-xs text-blue-100">Difficulty</p>
              <p className="text-lg font-bold text-white">Intermediate</p>
            </div>
          </div>
          <p className="text-blue-100 mt-4 text-sm leading-relaxed">
            You're discussing compensation with a hiring manager. Use your
            negotiation skills to secure the best possible offer while maintaining
            a positive relationship.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg h-[calc(100vh-340px)] flex flex-col">
          <ChatInterface
            messages={messages}
            onSendMessage={onSendMessage}
            placeholder="Type your response..."
            theme="academy"
            isTyping={isTyping}
          />
        </div>
      </main>
    </div>
  );
}
