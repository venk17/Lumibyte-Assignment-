import React from 'react';
import { User, Bot } from 'lucide-react';
import AnswerFeedback from './AnswerFeedback';
import TableResponse from './TableResponse';

const MessageBubble = ({ message, onFeedback }) => {
  const isUser = message.type === 'user';

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-4xl w-full ${isUser ? 'flex-row-reverse' : 'flex-row'} space-x-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-blue-600 text-white' 
            : message.isError
              ? 'bg-red-500 text-white'
              : 'bg-gray-600 text-white'
        }`}>
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>

        {/* Message Content */}
        <div className="flex-1 min-w-0">
          <div className={`inline-block px-4 py-3 rounded-2xl max-w-full ${
            isUser
              ? 'bg-blue-600 text-white ml-12'
              : message.isError
                ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white mr-12'
          }`}>
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          </div>

          {/* Table Data */}
          {message.tableData && (
            <div className="mt-4 mr-12">
              <TableResponse data={message.tableData} />
            </div>
          )}

          {/* Timestamp and Feedback */}
          <div className={`mt-2 flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400 ${
            isUser ? 'justify-end mr-12' : 'justify-start'
          }`}>
            <span>{formatTime(message.timestamp)}</span>
            
            {!isUser && !message.isError && (
              <AnswerFeedback
                messageId={message.id}
                currentFeedback={message.feedback}
                onFeedback={onFeedback}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;