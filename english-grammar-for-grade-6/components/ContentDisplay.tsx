
import React from 'react';
import { GrammarTopic } from '../types';

interface ContentDisplayProps {
  topic: GrammarTopic;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ topic }) => {
  return (
    <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 border-b-4 border-blue-500 pb-4 mb-8">
          {topic.id}. {topic.title}
        </h1>
        <div className="prose prose-lg max-w-none prose-blue prose-headings:font-bold prose-a:text-blue-600 prose-strong:text-gray-900">
           {topic.content}
        </div>
      </div>
    </main>
  );
};

export default ContentDisplay;
