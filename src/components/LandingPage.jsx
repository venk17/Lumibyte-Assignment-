import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Zap, Shield, BarChart3 } from 'lucide-react';
import api from '../services/api';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const response = await api.createNewChat();
      const sessionId = response.data.sessionId;
      navigate(`/chat/${sessionId}`);
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  const features = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Interactive Conversations",
      description: "Engage in natural conversations with AI-powered responses"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Data Visualization", 
      description: "Get structured data responses in beautiful table formats"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast & Responsive",
      description: "Lightning-fast responses with modern, intuitive interface"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Session Management",
      description: "Save and revisit your conversation history anytime"
    }
  ];

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ChatGPT Clone
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience intelligent conversations with structured data responses, 
            session management, and a beautiful interface designed for productivity.
          </p>
          
          <button
            onClick={handleNewChat}
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start New Chat
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border border-blue-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Create your first chat session and experience the power of AI-driven conversations.
          </p>
          <button
            onClick={handleNewChat}
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Begin Your First Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;