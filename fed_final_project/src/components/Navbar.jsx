
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser, logout } from '../store.js';

export default function Navbar(){
  const nav = useNavigate();
  const user = currentUser();
  const onLogout=()=>{ logout(); nav('/'); };
  if(!user) return null;

  return (
    <div className="topbar">
      <span className="badge">{user?.role === 'admin' ? 'Admin' : 'Student'}: {user?.name}</span>
      <button className="button ghost small" onClick={onLogout}>↪ Logout</button>
    </div>
  );
}
