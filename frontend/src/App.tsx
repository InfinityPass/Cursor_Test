import { useState } from 'react';
import { Login } from './components/Login';
import { ChatContainer } from './components/ChatContainer';
import { useChatStream } from './hooks/useChatStream';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const { messages, isLoading, error, sendMessage, clearChat } =
    useChatStream();

  const handleLogin = (user: string) => {
    setUsername(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    clearChat();
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen">
      <ChatContainer
        messages={messages}
        isLoading={isLoading}
        onSendMessage={sendMessage}
        onClearChat={clearChat}
      />
      {error && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {error}
        </div>
      )}
      {/* 用户信息显示 */}
      <div className="fixed top-4 right-4 text-sm text-gray-600 dark:text-gray-400">
        <span>用户: {username}</span>
        <button
          onClick={handleLogout}
          className="ml-2 text-blue-500 hover:text-blue-600"
        >
          退出
        </button>
      </div>
    </div>
  );
}

export default App;
