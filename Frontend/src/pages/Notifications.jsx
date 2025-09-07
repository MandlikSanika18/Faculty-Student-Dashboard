import { useEffect, useState } from 'react';
import socket from '../socket/socket';

function Notifications({ userId }) {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    socket.emit('join', userId);
    socket.on('new-notification', (data) => {
      setNotifs(prev => [...prev, data]);
    });

    return () => {
      socket.off('new-notification');
    };
  }, [userId]);

  return (
    <div>
      <h4>Notifications</h4>
      <ul>
        {notifs.map((n, i) => (
          <li key={i}>{n.message}</li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;
