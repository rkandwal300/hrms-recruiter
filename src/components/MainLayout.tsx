import { useState } from 'react';
import { ChatSidebar } from './ChatSidebar';
import { ChatWindow } from './ChatWindow';
import { ResumeResultsDrawer } from './ResumeResultsDrawer';
import { CandidateDetailsModal } from './CandidateDetailsModal';
import { createMockChatHistory, mockCandidates } from './mockData';
import type { ChatHistory, Candidate, ChatMessage } from './types';

export function MainLayout() {
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>(createMockChatHistory());
  const [currentChat, setCurrentChat] = useState<ChatHistory | null>(chatHistory[0]);
  const [showResults, setShowResults] = useState(false);
  const [selectedCandidates, setSelectedCandidates] = useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNewChat = () => {
    const newChat: ChatHistory = {
      id: Date.now().toString(),
      title: 'New Chat',
      lastMessage: '',
      timestamp: new Date(),
      messages: []
    };
    setChatHistory(prev => [newChat, ...prev]);
    setCurrentChat(newChat);
  };

  const handleSendMessage = (content: string) => {
    if (!currentChat) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    // Simulate AI response with candidate matches
    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: `I found ${mockCandidates.length} matching candidates based on your requirements. Click "View Matching Candidates" to see the results.`,
      timestamp: new Date(),
      candidates: mockCandidates
    };

    const updatedMessages = [...currentChat.messages, userMessage, assistantMessage];
    
    const updatedChat: ChatHistory = {
      ...currentChat,
      title: currentChat.title === 'New Chat' ? content.slice(0, 50) + '...' : currentChat.title,
      lastMessage: assistantMessage.content,
      messages: updatedMessages
    };

    setCurrentChat(updatedChat);
    setChatHistory(prev => prev.map(chat => 
      chat.id === currentChat.id ? updatedChat : chat
    ));
  };

  const handleViewCandidates = (candidates: Candidate[]) => {
    setSelectedCandidates(candidates);
    setShowResults(true);
  };

  const filteredChatHistory = chatHistory.filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex bg-gray-50">
      <ChatSidebar
        chatHistory={filteredChatHistory}
        currentChat={currentChat}
        onSelectChat={setCurrentChat}
        onNewChat={handleNewChat}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="flex-1 flex flex-col">
        <ChatWindow
          currentChat={currentChat}
          onSendMessage={handleSendMessage}
          onViewCandidates={handleViewCandidates}
        />
      </div>

      <ResumeResultsDrawer
        isOpen={showResults}
        onClose={() => setShowResults(false)}
        candidates={selectedCandidates}
        onViewDetails={setSelectedCandidate}
      />

      <CandidateDetailsModal
        candidate={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
}