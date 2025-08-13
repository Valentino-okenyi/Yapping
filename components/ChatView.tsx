
import React, { useState, useEffect, useRef } from 'react';
import type { Message as MessageType, User } from '../types';
import api from '../services/mockApi';
import { HashtagIcon, PlusIcon } from './Icons';

interface ChatViewProps {
  serverId: string;
  channelId?: string;
}

const Message = ({ message }: { message: MessageType }): React.ReactNode => {
    const [author, setAuthor] = useState<User | null>(null);

    useEffect(() => {
        api.getUser(message.authorId).then(user => setAuthor(user || null));
    }, [message.authorId]);

    if (!author) {
        return <div className="h-16 w-full animate-pulse rounded-md bg-yapping-gray-4/50 my-4"></div>;
    }

    return (
        <div className="group flex p-4 hover:bg-yapping-gray-1/50">
            <img src={author.avatarUrl} alt={author.name} className="h-10 w-10 rounded-full mr-4 mt-1"/>
            <div>
                <div className="flex items-baseline">
                    <p className="font-semibold text-white mr-2">{author.name}</p>
                    <p className="text-xs text-yapping-gray-5">{message.timestamp}</p>
                </div>
                <p className="text-gray-300">{message.content}</p>
            </div>
        </div>
    );
};

function ChatView({ serverId, channelId }: ChatViewProps): React.ReactNode {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [channelName, setChannelName] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (channelId) {
      setMessages([]); // Clear previous messages
      api.getChannelMessages(channelId).then(setMessages);
      api.getServer(serverId).then(server => {
          const channel = server?.channels.find(c => c.id === channelId);
          setChannelName(channel?.name || '');
      });
    }
  }, [channelId, serverId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !channelId) return;

    const sentMessage = await api.sendMessage(channelId, newMessage);
    setMessages(prev => [...prev, sentMessage]);
    setNewMessage('');
  };
  
  if (!channelId) {
      return (
          <div className="flex-1 bg-yapping-gray-2 flex items-center justify-center">
              <p className="text-yapping-gray-5">Select a channel to start yapping!</p>
          </div>
      );
  }

  return (
    <div className="flex flex-1 flex-col bg-yapping-gray-2">
      <div className="flex h-12 items-center border-b border-yapping-gray-1 px-4 shadow-md">
        <HashtagIcon className="h-6 w-6 text-yapping-gray-5" />
        <p className="ml-2 font-semibold text-white">{channelName}</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
             {messages.map(msg => <Message key={msg.id} message={msg} />)}
             <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="px-4 pb-6">
        <form onSubmit={handleSendMessage} className="relative">
          <div className="absolute left-0 top-0 flex h-full items-center pl-4">
            <button type="button" className="flex h-6 w-6 items-center justify-center rounded-full bg-yapping-gray-4 text-white hover:bg-yapping-green">
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder={`Message #${channelName}`}
            className="w-full rounded-lg bg-yapping-gray-4 py-3 pl-14 pr-4 text-white placeholder-yapping-gray-5 focus:outline-none"
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}

export default ChatView;
