
import type { User, Server, Channel, Message } from '../types';

const users: Record<string, User> = {
  '1': { id: '1', name: 'Hyperion', avatarUrl: 'https://picsum.photos/seed/user1/48/48', status: 'online' },
  '2': { id: '2', name: 'Seraphina', avatarUrl: 'https://picsum.photos/seed/user2/48/48', status: 'online' },
  '3': { id: '3', name: 'Orion', avatarUrl: 'https://picsum.photos/seed/user3/48/48', status: 'idle' },
  '4': { id: '4', name: 'Lyra', avatarUrl: 'https://picsum.photos/seed/user4/48/48', status: 'dnd' },
  '5': { id: '5', name: 'Draco', avatarUrl: 'https://picsum.photos/seed/user5/48/48', status: 'offline' },
  '6': { id: '6', name: 'Celeste', avatarUrl: 'https://picsum.photos/seed/user6/48/48', status: 'online' },
  '7': { id: '7', name: 'Yapper', avatarUrl: 'https://picsum.photos/seed/yapper/48/48', status: 'online' },
};

const messages: Record<string, Message[]> = {
  '1': [
    { id: '1', authorId: '2', content: 'Hey everyone, welcome to the general channel! Feel free to introduce yourselves.', timestamp: 'Yesterday at 4:30 PM' },
    { id: '2', authorId: '3', content: 'Hi! I\'m Orion. Excited to be here!', timestamp: 'Yesterday at 4:32 PM' },
    { id: '3', authorId: '1', content: 'Glad to have you, Orion!', timestamp: 'Yesterday at 4:35 PM' },
    { id: '4', authorId: '4', content: 'Hey, has anyone checked out the new project updates?', timestamp: 'Today at 9:15 AM' },
    { id: '5', authorId: '2', content: 'I did! They look amazing. The design team did a great job.', timestamp: 'Today at 9:17 AM' },
  ],
  '2': [
    { id: '6', authorId: '4', content: 'Project brainstorming session here. Any wild ideas?', timestamp: 'Yesterday at 2:00 PM' },
    { id: '7', authorId: '1', content: 'What if we made the entire UI out of cheese?', timestamp: 'Yesterday at 2:01 PM' },
    { id: '8', authorId: '4', content: '...I said wild, not insane, Hyperion.', timestamp: 'Yesterday at 2:02 PM' },
  ],
  '3': [],
  '4': [
    { id: '9', authorId: '6', content: 'Random chat time! What\'s everyone\'s favorite movie?', timestamp: 'Today at 11:00 AM' },
    { id: '10', authorId: '5', content: 'The one with the pixels.', timestamp: 'Today at 11:01 AM' },
  ],
  '5': [
      { id: '11', authorId: '3', content: 'Just dropping some cool resources here: `tailwindcss.com`, `react.dev`', timestamp: 'Yesterday at 8:00 PM' }
  ],
};

const servers: Server[] = [
  { 
    id: '1', 
    name: 'Yapping HQ', 
    imageUrl: 'https://picsum.photos/seed/server1/64/64',
    channels: [
      { id: '1', name: 'general', type: 'text' },
      { id: '2', name: 'projects', type: 'text' },
      { id: '5', name: 'resources', type: 'text' },
      { id: '3', name: 'Lounge', type: 'voice' },
    ],
    members: ['1', '2', '3', '4', '5', '6', '7']
  },
  { 
    id: '2', 
    name: 'Gaming Zone', 
    imageUrl: 'https://picsum.photos/seed/server2/64/64',
    channels: [
      { id: '4', name: 'off-topic', type: 'text' },
      { id: '6', name: 'Squad A', type: 'voice' },
    ],
    members: ['1', '3', '5', '7']
  },
  {
    id: '3',
    name: 'Study Group',
    imageUrl: 'https://picsum.photos/seed/server3/64/64',
    channels: [
        {id: '7', name: 'homework-help', type: 'text'},
        {id: '8', name: 'Quiet Room', type: 'voice'},
    ],
    members: ['2', '4', '6']
  }
];

const api = {
  getServers: (): Promise<Server[]> => {
    return new Promise(resolve => setTimeout(() => resolve(servers), 200));
  },
  getServer: (id: string): Promise<Server | undefined> => {
    return new Promise(resolve => setTimeout(() => resolve(servers.find(s => s.id === id)), 200));
  },
  getChannelMessages: (channelId: string): Promise<Message[]> => {
    return new Promise(resolve => setTimeout(() => resolve(messages[channelId] || []), 300));
  },
  getUser: (userId: string): Promise<User | undefined> => {
     return new Promise(resolve => setTimeout(() => resolve(users[userId]), 50));
  },
  getUsers: (userIds: string[]): Promise<User[]> => {
    const foundUsers = userIds.map(id => users[id]).filter(Boolean);
    return new Promise(resolve => setTimeout(() => resolve(foundUsers), 150));
  },
  sendMessage: (channelId: string, text: string): Promise<Message> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const newMessage: Message = {
                id: Date.now().toString(),
                authorId: '7', // Current user is 'Yapper'
                content: text,
                timestamp: 'Now'
            };
            if (!messages[channelId]) {
                messages[channelId] = [];
            }
            messages[channelId].push(newMessage);
            resolve(newMessage);
        }, 100);
    });
  }
};

export default api;
