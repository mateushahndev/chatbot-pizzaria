// App.jsx
import Input from "./components/Input";
import Chat from "./components/Chat";
import './components/styles/App.css';
import { useState, useRef, useEffect } from "react";
import Chatbot from '../utils/chatbot';

function App() {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = mainRef.current.scrollHeight;
    }
  }, [messages]);

  const handleChange = (e) => setText(e.target.value);

  const handleClick = () => {
    if(text.trim() !== '') {
      const botResponse = Chatbot.getResponse(text);
      setMessages(prev => [
        ...prev,
        { text, sender: 'user' },
        { text: botResponse, sender: 'robot' }
      ]);
      setText('');
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') handleClick();
  };

  return (
    <main ref={mainRef}>
      <Chat messages={messages} />
      <Input onChange={handleChange} onClick={handleClick} value={text} onKeyDown={handleKeyDown} />
    </main>
  )
}

export default App;
