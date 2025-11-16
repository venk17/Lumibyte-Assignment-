import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, MessageSquare, User, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';

const Sidebar = ({ onClose }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { sessionId } = useParams();

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const response = await api.getSessions();
      setSessions(response.data);
    } catch (error) {
      console.error('Failed to load sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = async () => {
    try {
      const response = await api.createNewChat();
      const newSessionId = response.data.sessionId;
      navigate(`/chat/${newSessionId}`);
      onClose?.();
      // Reload sessions to include the new one
      loadSessions();
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className={`h-full bg-gray-900 text-white flex flex-col transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-80'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h2 className="text-lg font-semibold">Chat History</h2>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors hidden lg:block"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={handleNewChat}
          className={`w-full flex items-center justify-center space-x-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors ${
            collapsed ? 'px-2' : ''
          }`}
        >
          <Plus size={18} />
          {!collapsed && <span>New Chat</span>}
        </button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto px-4">
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`animate-pulse bg-gray-800 rounded-lg ${collapsed ? 'h-12 w-12' : 'h-16'}`} />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {sessions.map((session) => (
              <Link
                key={session.id}
                to={`/chat/${session.id}`}
                onClick={onClose}
                className={`block w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors group ${
                  sessionId === session.id ? 'bg-gray-800 border-l-4 border-blue-500' : ''
                } ${collapsed ? 'px-2' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <MessageSquare size={18} className="text-gray-400 flex-shrink-0" />
                  {!collapsed && (
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{session.title}</p>
                      <p className="text-sm text-gray-400 truncate">
                        {formatDate(session.createdAt)}
                      </p>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-gray-700">
        <div className={`flex items-center space-x-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <User size={16} />
          </div>
          {!collapsed && (
            <div className="flex-1">
              <p className="font-medium">John Doe</p>
              <p className="text-sm text-gray-400">john@example.com</p>
            </div>
          )}
          {!collapsed && (
            <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <Settings size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;