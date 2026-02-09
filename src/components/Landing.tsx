import { Briefcase, Swords } from 'lucide-react';
import { AppMode } from '../types';

interface LandingProps {
  onSelectMode: (mode: AppMode) => void;
}

export default function Landing({ onSelectMode }: LandingProps) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="flex-1 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-8 relative group">
        <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
        <div className="max-w-md text-center z-10">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Briefcase className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">The Academy</h2>
          <p className="text-xl text-gray-600 mb-8">
            Master Soft Skills & Negotiation
          </p>
          <p className="text-sm text-gray-500 mb-8 leading-relaxed">
            Professional training environment designed to elevate your communication
            and negotiation capabilities in corporate settings.
          </p>
          <button
            onClick={() => onSelectMode('academy')}
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Enter Office
          </button>
        </div>
      </div>

      <div className="flex-1 bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-8 relative group">
        <div className="absolute inset-0 bg-green-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
        <div className="max-w-md text-center z-10">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/50">
              <Swords className="w-10 h-10 text-black" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-green-500 mb-4 font-mono">
            The Arena
          </h2>
          <p className="text-xl text-green-400 mb-8 font-mono">
            Gamified Social Survival RPG
          </p>
          <p className="text-sm text-gray-400 mb-8 leading-relaxed">
            Enter the digital battleground. Level up your social combat skills
            through intense scenario-based challenges.
          </p>
          <button
            onClick={() => onSelectMode('arena')}
            className="px-8 py-4 bg-green-500 text-black rounded-xl font-bold text-lg hover:bg-green-400 transition-all duration-200 shadow-lg shadow-green-500/50 hover:shadow-xl transform hover:-translate-y-0.5 font-mono"
          >
            Enter Dungeon
          </button>
        </div>
      </div>
    </div>
  );
}
