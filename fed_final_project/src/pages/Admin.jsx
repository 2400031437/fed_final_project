
import React, { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { currentUser, listProjects, setProjectStatus, countByStatus } from '../store.js';
import { useNavigate } from 'react-router-dom';

const STATUSES = ['All Projects','Pending Review','Approved','Needs Revision','Drafts'];

export default function Admin(){
  const nav=useNavigate();
  const user=currentUser();
  useEffect(()=>{ if(!user || user.role!=='admin') nav('/auth'); },[]);

  const [filter,setFilter]=useState('All Projects');
  const [projects,setProjects]=useState([]);
  const load=()=> setProjects(listProjects('admin', currentUser()));
  useEffect(()=>{ load(); },[]);

  const stats = countByStatus(projects);
  const filtered = projects.filter(p=>filter==='All Projects' ? true : p.status===filter);

  const setStatus=(id,status)=>{ setProjectStatus(id,status); load(); };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Admin Dashboard</h2>
        <div className="muted">Manage student submissions</div>

        <div className="grid" style={{marginTop:16}}>
          <div className="card stat"><div className="muted">Total Submissions</div><div style={{fontSize:36,fontWeight:800}}>{stats.total}</div></div>
          <div className="card stat"><div className="muted">Pending Review</div><div style={{fontSize:36,fontWeight:800,color:'#2563eb'}}>{stats.pending}</div></div>
          <div className="card stat"><div className="muted">Approved</div><div style={{fontSize:36,fontWeight:800,color:'var(--green)'}}>{stats.approved}</div></div>
          <div className="card stat"><div className="muted">Needs Revision</div><div style={{fontSize:36,fontWeight:800,color:'var(--yellow)'}}>{stats.revision}</div></div>
        </div>

        <div className="row" style={{justifyContent:'space-between',alignItems:'center',marginTop:18}}>
          <h3>Project Submissions</h3>
          <select className="select" value={filter} onChange={e=>setFilter(e.target.value)}>
            {STATUSES.map(s=>(<option key={s} value={s}>{s}</option>))}
          </select>
        </div>

        {filtered.length===0 ? (
          <div className="card center" style={{minHeight:160}}>No projects to review</div>
        ) : (
          <div className="list">
            {filtered.map(p=>(
              <div className="item" key={p.id}>
                <img src={p.image} alt="project"/>
                <div className="meta">
                  <div style={{display:'flex',justifyContent:'space-between'}}>
                    <strong>{p.title}</strong>
                    <span className={"status " + (p.status==='Approved'?'approved':p.status==='Needs Revision'?'revision':'pending')}>{p.status}</span>
                  </div>
                  <div className="muted">{p.description}</div>
                  <div className="row" style={{marginTop:8}}>
                    <button className="button small ghost" onClick={()=>setStatus(p.id,'Pending Review')}>Mark Pending</button>
                    <button className="button small primary" onClick={()=>setStatus(p.id,'Approved')}>Approve</button>
                    <button className="button small ghost" onClick={()=>setStatus(p.id,'Needs Revision')}>Needs Revision</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
