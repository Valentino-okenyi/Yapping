
import React, { useState, useEffect } from 'react';
import type { User, Server } from '../types';
import api from '../services/mockApi';

interface UserListProps {
  serverId: string;
}

const UserRow = ({ user }: { user: User }) => {
  const statusColor = {
    online: 'bg-green-500',
    idle: 'bg-yellow-500',
    dnd: 'bg-red-500',
    offline: 'bg-gray-500',
  };

  return (
    <div className="group flex items-center p-2 rounded-md hover:bg-yapping-gray-4/50">
      <div className="relative">
        <img src={user.avatarUrl} alt={user.name} className="h-8 w-8 rounded-full" />
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-yapping-gray-2 ${statusColor[user.status]}`}
        />
      </div>
      <p className={`ml-3 font-medium ${user.status === 'offline' ? 'text-yapping-gray-5' : 'text-gray-300'}`}>
        {user.name}
      </p>
    </div>
  );
};

function UserList({ serverId }: UserListProps): React.ReactNode {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    if (serverId && serverId !== '@me') {
      api.getServer(serverId).then(server => {
        if (server) {
          api.getUsers(server.members).then(setUsers);
        } else {
            setUsers([]);
        }
      });
    } else {
      setUsers([]);
    }
  }, [serverId]);

  if (!users.length) {
    return null; // Don't render if no users or in DMs
  }
  
  const onlineUsers = users.filter(u => u.status !== 'offline');
  const offlineUsers = users.filter(u => u.status === 'offline');


  return (
    <div className="flex w-60 flex-col bg-yapping-gray-3 p-3">
        {onlineUsers.length > 0 && (
            <div>
                <h2 className="text-xs font-bold uppercase text-yapping-gray-5 mb-2">Online — {onlineUsers.length}</h2>
                <div className="space-y-1">
                    {onlineUsers.map(user => <UserRow key={user.id} user={user} />)}
                </div>
            </div>
        )}
        {offlineUsers.length > 0 && (
            <div className="mt-4">
                <h2 className="text-xs font-bold uppercase text-yapping-gray-5 mb-2">Offline — {offlineUsers.length}</h2>
                <div className="space-y-1">
                    {offlineUsers.map(user => <UserRow key={user.id} user={user} />)}
                </div>
            </div>
        )}
    </div>
  );
}

export default UserList;
