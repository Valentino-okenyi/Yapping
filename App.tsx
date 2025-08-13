
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';

function App(): React.ReactNode {
  return (
    <HashRouter>
      <Routes>
        <Route path="/channels/:serverId/:channelId" element={<MainLayout />} />
        <Route path="/channels/:serverId" element={<MainLayout />} />
        <Route path="*" element={<Navigate to="/channels/1/1" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
