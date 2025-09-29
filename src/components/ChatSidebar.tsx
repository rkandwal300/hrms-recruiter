import { Search, Plus, MessageSquare, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import type { ChatHistory } from './types';

interface ChatSidebarProps {
  chatHistory: ChatHistory[];
  currentChat: ChatHistory | null;
  onSelectChat: (chat: ChatHistory) => void;
  onNewChat: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function ChatSidebar({
  chatHistory,
  currentChat,
  onSelectChat,
  onNewChat,
  searchQuery,
  onSearchChange
}: ChatSidebarProps) {
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return timestamp.toLocaleDateString();
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-semibold text-gray-900">HRMS Recruiter</h1>
        </div>
        
        <Button 
          onClick={onNewChat}
          className="w-full bg-blue-600 hover:bg-blue-700 mb-4"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Chat History */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {chatHistory.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No chats found</p>
            </div>
          ) : (
            chatHistory.map((chat) => (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat)}
                className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
                  currentChat?.id === chat.id
                    ? 'bg-blue-50 border border-blue-200'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-medium text-sm text-gray-900 truncate flex-1">
                    {chat.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500 ml-2">
                    <Clock className="w-3 h-3" />
                    {formatTimestamp(chat.timestamp)}
                  </div>
                </div>
                <p className="text-xs text-gray-600 truncate">
                  {chat.lastMessage || 'No messages yet'}
                </p>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}