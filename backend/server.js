import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { mockData } from './mockData.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for sessions
let sessions = mockData.sessions;
let sessionHistory = mockData.sessionHistory;

// Routes

// Get all sessions for sidebar
app.get('/api/sessions', (req, res) => {
  try {
    res.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sessions'
    });
  }
});

// Create new chat session
app.get('/api/new-chat', (req, res) => {
  try {
    const sessionId = uuidv4();
    const newSession = {
      id: sessionId,
      title: `Chat ${sessions.length + 1}`,
      createdAt: new Date().toISOString(),
      lastMessage: null
    };
    
    sessions.unshift(newSession);
    sessionHistory[sessionId] = [];
    
    res.json({
      success: true,
      data: { sessionId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create new chat'
    });
  }
});

// Get session history
app.get('/api/session/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    const history = sessionHistory[sessionId] || [];
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch session history'
    });
  }
});

// Send message and get response
app.post('/api/chat/:id', (req, res) => {
  try {
    const sessionId = req.params.id;
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    // Initialize session history if it doesn't exist
    if (!sessionHistory[sessionId]) {
      sessionHistory[sessionId] = [];
    }

    // Add user message to history
    const userMessage = {
      id: uuidv4(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    // Generate mock response
    const mockResponse = mockData.generateResponse(message);
    const assistantMessage = {
      id: uuidv4(),
      type: 'assistant',
      content: mockResponse.description,
      tableData: mockResponse.tableData,
      timestamp: new Date().toISOString(),
      feedback: null
    };

    // Add both messages to history
    sessionHistory[sessionId].push(userMessage, assistantMessage);

    // Update session title if it's the first message
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    if (sessionIndex !== -1 && !sessions[sessionIndex].lastMessage) {
      sessions[sessionIndex].title = message.length > 30 ? 
        message.substring(0, 30) + '...' : message;
      sessions[sessionIndex].lastMessage = new Date().toISOString();
    }

    res.json({
      success: true,
      data: assistantMessage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process message'
    });
  }
});

// Update message feedback
app.post('/api/feedback/:messageId', (req, res) => {
  try {
    const messageId = req.params.messageId;
    const { feedback } = req.body;

    // Find and update feedback in session history
    Object.keys(sessionHistory).forEach(sessionId => {
      const message = sessionHistory[sessionId].find(msg => msg.id === messageId);
      if (message && message.type === 'assistant') {
        message.feedback = feedback;
      }
    });

    res.json({
      success: true,
      data: { messageId, feedback }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update feedback'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Chat API is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API endpoints available at http://localhost:${PORT}/api`);
});