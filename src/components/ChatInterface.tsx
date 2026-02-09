import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  placeholder: string;
  theme: 'academy' | 'arena';
  isTyping: boolean;
}

export default function ChatInterface({
  messages,
  onSendMessage,
  placeholder,
  theme,
  isTyping,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const isAcademy = theme === 'academy';

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
                message.sender === 'user'
                  ? isAcademy
                    ? 'bg-blue-600 text-white'
                    : 'bg-green-500 text-black font-mono'
                  : isAcademy
                  ? 'bg-gray-200 text-gray-900'
                  : 'bg-gray-800 text-green-400 font-mono border border-green-500/30'
              }`}
            >
              <p className={`text-sm ${isAcademy ? '' : 'font-mono'}`}>
                {message.text}
              </p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === 'user'
                    ? isAcademy
                      ? 'text-blue-200'
                      : 'text-black/60'
                    : isAcademy
                    ? 'text-gray-500'
                    : 'text-green-500/60'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div
              className={`rounded-2xl px-4 py-3 ${
                isAcademy
                  ? 'bg-gray-200 text-gray-900'
                  : 'bg-gray-800 text-green-400 font-mono border border-green-500/30'
              }`}
            >
              <div className="flex space-x-2">
                <div
                  className={`w-2 h-2 rounded-full animate-bounce ${
                    isAcademy ? 'bg-gray-400' : 'bg-green-500'
                  }`}
                  style={{ animationDelay: '0ms' }}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full animate-bounce ${
                    isAcademy ? 'bg-gray-400' : 'bg-green-500'
                  }`}
                  style={{ animationDelay: '150ms' }}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full animate-bounce ${
                    isAcademy ? 'bg-gray-400' : 'bg-green-500'
                  }`}
                  style={{ animationDelay: '300ms' }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className={`flex-1 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 ${
              isAcademy
                ? 'bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                : 'bg-gray-900 text-green-400 placeholder-green-600 focus:ring-green-500 font-mono border border-green-500/30'
            }`}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              isAcademy
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-green-500 text-black hover:bg-green-400 font-mono'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
