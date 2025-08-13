
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import type { Server } from '../types';
import api from '../services/mockApi';
import Tooltip from './Tooltip';
import { PlusIcon } from './Icons';

interface ServerListProps {
  currentServerId: string;
}

const ServerIcon = ({ server, isActive }: { server: Server; isActive: boolean }): React.ReactNode => (
  <Tooltip text={server.name}>
    <NavLink
      to={`/channels/${server.id}`}
      className="relative flex h-12 w-12 items-center justify-center"
    >
      <div
        className={`absolute left-0 top-0 h-full w-1.5 transform rounded-r-full bg-white transition-all duration-200 ${
          isActive ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
        }`}
      />
      <img
        src={server.imageUrl}
        alt={server.name}
        className={`h-12 w-12 object-cover transition-all duration-200 ${
          isActive ? 'rounded-2xl' : 'rounded-full group-hover:rounded-2xl'
        }`}
      />
    </NavLink>
  </Tooltip>
);

function ServerList({ currentServerId }: ServerListProps): React.ReactNode {
  const [servers, setServers] = useState<Server[]>([]);

  useEffect(() => {
    api.getServers().then(setServers);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-2 bg-yapping-gray-1 p-3">
      <Tooltip text="Direct Messages">
         <NavLink
            to={`/channels/@me`}
            className={({isActive}) => `flex h-12 w-12 items-center justify-center bg-yapping-gray-3 transition-all duration-200 ${isActive ? 'rounded-2xl bg-yapping-blue' : 'rounded-full hover:rounded-2xl hover:bg-yapping-blue'}`}
        >
            <p className="text-2xl font-bold">Y</p>
        </NavLink>
      </Tooltip>
      
      <div className="h-0.5 w-8 bg-yapping-gray-3 rounded-full" />
      
      {servers.map(server => (
        <ServerIcon key={server.id} server={server} isActive={server.id === currentServerId} />
      ))}

      <Tooltip text="Add a Server">
        <button className="flex h-12 w-12 items-center justify-center rounded-full bg-yapping-gray-3 text-yapping-green transition-all duration-200 hover:rounded-2xl hover:bg-yapping-green hover:text-white">
          <PlusIcon className="h-6 w-6" />
        </button>
      </Tooltip>
    </div>
  );
}

export default ServerList;
