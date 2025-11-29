
import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Landing from './Landing.jsx';
import Auth from './Auth.jsx';
import Dashboard from './Dashboard.jsx';
import Admin from './Admin.jsx';

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Landing/>}/>
      <Route path="/auth" element={<Auth/>}/>
      <Route path="/student" element={<Dashboard/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="*" element={<Landing/>}/>
    </Routes>
  );
}
