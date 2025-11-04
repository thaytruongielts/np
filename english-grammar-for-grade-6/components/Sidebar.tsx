
import React from 'react';
import { GrammarTopic } from '../types';

interface SidebarProps {
  topics: GrammarTopic[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ topics, selectedIndex, onSelect, isOpen, setIsOpen }) => {
  const baseClasses = "flex items-center w-full text-left p-3 rounded-lg transition-all duration-200";
  const activeClasses = "bg-blue-600 text-white shadow-md";
  const inactiveClasses = "hover:bg-blue-100 hover:text-blue-700";

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={() => setIsOpen(false)}></div>}
      
      <aside className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 w-72 p-4 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:h-auto md:min-h-screen z-40`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-700">Grammar Lessons</h2>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-2 rounded-md hover:bg-gray-100">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
               <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
             </svg>
          </button>
        </div>
        <nav>
          <ul className="space-y-2">
            {topics.map((topic, index) => (
              <li key={topic.id}>
                <button
                  onClick={() => onSelect(index)}
                  className={`${baseClasses} ${index === selectedIndex ? activeClasses : inactiveClasses}`}
                >
                  <span className="bg-blue-100 text-blue-600 font-semibold rounded-md w-8 h-8 flex items-center justify-center mr-3">
                    {topic.id}
                  </span>
                  <span className="font-medium">{topic.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
