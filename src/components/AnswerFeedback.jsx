import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

const AnswerFeedback = ({ messageId, currentFeedback, onFeedback }) => {
  const [feedback, setFeedback] = useState(currentFeedback);

  const handleFeedback = (type) => {
    const newFeedback = feedback === type ? null : type;
    setFeedback(newFeedback);
    onFeedback(messageId, newFeedback);
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleFeedback('like')}
        className={`p-1 rounded transition-colors ${
          feedback === 'like'
            ? 'text-green-600 bg-green-100 dark:bg-green-900/20'
            : 'text-gray-400 hover:text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20'
        }`}
        title="Like this response"
      >
        <ThumbsUp size={14} />
      </button>
      
      <button
        onClick={() => handleFeedback('dislike')}
        className={`p-1 rounded transition-colors ${
          feedback === 'dislike'
            ? 'text-red-600 bg-red-100 dark:bg-red-900/20'
            : 'text-gray-400 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20'
        }`}
        title="Dislike this response"
      >
        <ThumbsDown size={14} />
      </button>
    </div>
  );
};

export default AnswerFeedback;