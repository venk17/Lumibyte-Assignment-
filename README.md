# ChatGPT Clone Application

A modern, responsive chat application built with React and Node.js that mimics ChatGPT's interface with session management, structured data responses, and theme toggling.

## 🚀 Features

### Frontend
- **Modern React Interface**: Clean, responsive design inspired by ChatGPT
- **Session Management**: Create new chats with unique URLs and view conversation history
- **Dark/Light Theme**: Toggle between themes with persistent storage
- **Structured Data Display**: Beautiful table rendering for data responses
- **Answer Feedback**: Like/dislike system for responses
- **Mobile Responsive**: Optimized for all device sizes
- **Collapsible Sidebar**: Space-efficient navigation

### Backend
- **REST API**: Express.js server with mock data endpoints
- **Session Management**: Unique session IDs and conversation history
- **Mock Data**: Realistic responses with structured table data
- **CORS Enabled**: Frontend-backend communication ready

## 🛠️ Technology Stack

- **Frontend**: React 18, React Router, Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js, UUID
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS with dark mode support

## 📁 Project Structure

```
/
├── backend/
│   ├── server.js           # Express server and API routes
│   ├── mockData.js         # Static JSON data and response generator
│   └── package.json        # Backend dependencies
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx     # Collapsible session panel
│   │   ├── ChatWindow.jsx  # Main chat interface
│   │   ├── LandingPage.jsx # Welcome/new chat screen
│   │   ├── ChatInput.jsx   # Message input component
│   │   ├── MessageBubble.jsx # Individual message display
│   │   ├── TableResponse.jsx # Structured data table
│   │   ├── AnswerFeedback.jsx # Like/dislike buttons
│   │   └── ThemeToggle.jsx # Dark/light mode toggle
│   ├── services/
│   │   └── api.js          # API client with interceptors
│   ├── App.jsx             # Main app component and routing
│   └── main.jsx            # React root
└── package.json            # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chat-app
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:3001`

2. **Start the frontend development server**
   ```bash
   # In the root directory
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173` to use the application

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | Get all chat sessions |
| GET | `/api/new-chat` | Create new chat session |
| GET | `/api/session/:id` | Get session conversation history |
| POST | `/api/chat/:id` | Send message and receive response |
| POST | `/api/feedback/:messageId` | Update message feedback |
| GET | `/api/health` | Health check |

## 🎨 Features in Detail

### Session Management
- Each conversation gets a unique session ID in the URL
- Sessions are preserved and can be revisited
- Automatic session title generation from first message

### Structured Responses
- Mock data includes realistic table responses
- Beautiful table rendering with hover effects
- Responsive table design for mobile devices

### Theme System
- Dark/light mode toggle in header
- Persistent theme storage in localStorage
- Complete UI adaptation including tables and inputs

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Optimized layouts for tablet and desktop
- Touch-friendly interface elements

## 🔧 Customization

### Adding New Mock Responses
Edit `backend/mockData.js` to add new response patterns or modify the `generateResponse` function for more sophisticated logic.

### Styling Changes
The application uses Tailwind CSS. Modify component classes or extend `tailwind.config.js` for custom styles.

### API Integration
Replace mock data in the backend with real API calls or database connections as needed.

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Future Enhancements

- [ ] Real-time message streaming
- [ ] File upload support
- [ ] Export chat conversations
- [ ] Search within conversations
- [ ] Custom themes
- [ ] Voice input support
- [ ] Message editing and deletion