
export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  status: 'online' | 'idle' | 'dnd' | 'offline';
}

export interface Message {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
}

export interface Server {
  id: string;
  name: string;
  imageUrl: string;
  channels: Channel[];
  members: string[]; // array of user IDs
}
