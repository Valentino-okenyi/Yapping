
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import ServerList from './ServerList';
import ChannelList from './ChannelList';
import ChatView from './ChatView';
import UserList from './UserList';

function MainLayout(): React.ReactNode {
  const { serverId, channelId } = useParams<{ serverId: string; channelId: string }>();

  if (!serverId) {
    // Default to the first server if none is selected
    return <Navigate to="/channels/1/1" replace />;
  }

  // If a server is selected but no channel, redirect to its first channel
  // In a real app, you'd fetch server details to find its default channel
  if (serverId && !channelId) {
     return <Navigate to={`/channels/${serverId}/1`} replace />;
  }


  return (
    <div className="flex h-screen w-screen text-gray-200">
      <ServerList currentServerId={serverId} />
      <div className="flex flex-1">
        <ChannelList serverId={serverId} activeChannelId={channelId} />
        <div className="flex flex-1 bg-yapping-gray-2">
            <ChatView serverId={serverId} channelId={channelId} key={`${serverId}-${channelId}`} />
            <UserList serverId={serverId} />
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
