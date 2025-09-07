import { useEffect, useState } from 'react';
import socket from '../socket/socket';

function Chat({ userId }) {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.emit('join', userId);
    socket.on('receive-message', (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    return () => {
      socket.off('receive-message');
    };
  }, [userId]);

  const sendMessage = () => {
    socket.emit('send-message', { to: 'facultyID', text: message }); // Replace 'facultyID'
    setChat((prev) => [...prev, { text: message, self: true }]);
    setMessage('');
  };

  return (
    <div>
      <h3>Chat</h3>
      <div>
        {chat.map((m, i) => (
          <p key={i} style={{ textAlign: m.self ? 'right' : 'left' }}>{m.text}</p>
        ))}
      </div>
      <input value={message} onChange={e => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;
