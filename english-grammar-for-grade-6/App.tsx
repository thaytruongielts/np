
import React, { useState } from 'react';
import { grammarTopics } from './constants';
import Sidebar from './components/Sidebar';
import ContentDisplay from './components/ContentDisplay';

const App: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const selectedTopic = grammarTopics[selectedIndex];

  const handleSelectTopic = (index: number) => {
    setSelectedIndex(index);
    setIsSidebarOpen(false); // Close sidebar on topic selection on mobile
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 text-gray-800">
      <div className="md:hidden p-4 bg-white border-b border-gray-200 flex justify-between items-center sticky top-0 z-20">
        <h1 className="text-xl font-bold text-blue-600">Grammar Topics</h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      <Sidebar
        topics={grammarTopics}
        selectedIndex={selectedIndex}
        onSelect={handleSelectTopic}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <ContentDisplay topic={selectedTopic} />
    </div>
  );
};

export default App;
