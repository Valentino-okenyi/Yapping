
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import type { Server, User } from '../types';
import api from '../services/mockApi';
import { HashtagIcon, SpeakerIcon, SettingsIcon, MicIcon, HeadphoneIcon } from './Icons';

interface ChannelListProps {
  serverId: string;
  activeChannelId?: string;
}

const UserPanel = ({ user }: { user: User | null }): React.ReactNode => (
    <div className="mt-auto flex items-center bg-[#232428] p-2">
        {user ? (
            <>
                <div className="relative">
                    <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#232428] bg-green-500" />
                </div>
                <div className="ml-2 flex-1">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-yapping-gray-5">{user.status}</p>
                </div>
                <div className="flex items-center space-x-2 text-yapping-gray-5">
                    <button className="hover:text-white"><MicIcon className="h-5 w-5"/></button>
                    <button className="hover:text-white"><HeadphoneIcon className="h-5 w-5"/></button>
                    <button className="hover:text-white"><SettingsIcon className="h-5 w-5"/></button>
                </div>
            </>
        ) : (
            <div className="h-10 w-full animate-pulse rounded-md bg-yapping-gray-4"></div>
        )}
    </div>
);


function ChannelList({ serverId, activeChannelId }: ChannelListProps): React.ReactNode {
  const [server, setServer] = useState<Server | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    if (serverId !== '@me') {
      api.getServer(serverId).then(s => setServer(s || null));
    } else {
      setServer(null); // Handle DM view
    }
    api.getUser('7').then(setCurrentUser); // Fetch current user "Yapper"
  }, [serverId]);

  const renderChannelLink = (channel: { id: string, name: string, type: 'text' | 'voice' }) => {
    const Icon = channel.type === 'text' ? HashtagIcon : SpeakerIcon;
    const isActive = channel.id === activeChannelId;

    return (
        <NavLink
            key={channel.id}
            to={`/channels/${serverId}/${channel.id}`}
            className={`group flex items-center rounded px-2 py-1 text-yapping-gray-5 transition-colors duration-150 ${
                isActive ? 'bg-yapping-gray-4 text-white' : 'hover:bg-yapping-gray-4/50 hover:text-gray-300'
            }`}
        >
            <Icon className="mr-2 h-5 w-5" />
            <span className="flex-1 font-medium">{channel.name}</span>
        </NavLink>
    );
  };
  
  const textChannels = server?.channels.filter(c => c.type === 'text') || [];
  const voiceChannels = server?.channels.filter(c => c.type === 'voice') || [];

  return (
    <div className="flex w-60 flex-col bg-yapping-gray-3">
        <div className="border-b border-yapping-gray-1 p-4 shadow-md">
            <h1 className="truncate text-lg font-bold text-white">{server?.name || 'Direct Messages'}</h1>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto p-2">
            {server ? (
                <>
                    {textChannels.length > 0 && (
                        <div>
                            <p className="mb-1 px-2 text-xs font-bold uppercase text-yapping-gray-5">Text Channels</p>
                            {textChannels.map(renderChannelLink)}
                        </div>
                    )}
                    {voiceChannels.length > 0 && (
                        <div className="pt-4">
                            <p className="mb-1 px-2 text-xs font-bold uppercase text-yapping-gray-5">Voice Channels</p>
                            {voiceChannels.map(renderChannelLink)}
                        </div>
                    )}
                </>
            ) : (
                <div className="p-2">
                    <p className="text-yapping-gray-5">It's quiet... too quiet.</p>
                </div>
            )}
        </div>
       <UserPanel user={currentUser} />
    </div>
  );
}

export default ChannelList;
