import { useState, useRef, useEffect } from 'react';
import { Send, Users, Bot, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import type { ChatHistory, Candidate } from './types';

interface ChatWindowProps {
  currentChat: ChatHistory | null;
  onSendMessage: (message: string) => void;
  onViewCandidates: (candidates: Candidate[]) => void;
}

export function ChatWindow({ currentChat, onSendMessage, onViewCandidates }: ChatWindowProps) {
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [currentChat?.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!currentChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center">
          <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Welcome to HRMS Recruiter Chat
          </h2>
          <p className="text-gray-500">
            Start a new conversation to find the perfect candidates
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>
              <Bot className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h2>HRMS Recruiter Assistant</h2>
            <p className="text-sm text-gray-500">AI-powered candidate search</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {currentChat.messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p>Start by describing the role you're looking to fill...</p>
              <p className="text-sm mt-2">
                Example: "I need a Senior React Developer with 5+ years experience"
              </p>
            </div>
          ) : (
            currentChat.messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.type === 'assistant' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="mb-1">{message.content}</p>
                  
                  {message.candidates && message.candidates.length > 0 && (
                    <div className="mt-3">
                      <Button
                        onClick={() => onViewCandidates(message.candidates!)}
                        variant="outline"
                        size="sm"
                        className="bg-white text-gray-900 hover:bg-gray-50"
                      >
                        <Users className="w-4 h-4 mr-2" />
                        View {message.candidates.length} Matching Candidates
                      </Button>
                    </div>
                  )}
                  
                  <div className="text-xs opacity-70 mt-2">
                    {formatTimestamp(message.timestamp)}
                  </div>
                </div>

                {message.type === 'user' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe the role you're looking to fill..."
            className="flex-1"
          />
          <Button type="submit" disabled={!inputValue.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}