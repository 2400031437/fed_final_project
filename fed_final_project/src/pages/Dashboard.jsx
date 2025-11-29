
import React, { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { currentUser, listProjects, addProject, countByStatus } from '../store.js';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
  const nav=useNavigate();
  const user=currentUser();
  useEffect(()=>{ if(!user) nav('/auth'); },[]);

  const [open,setOpen]=useState(false);
  const [projects,setProjects]=useState([]);

  const load=()=>{ setProjects(listProjects('student', currentUser())); };
  useEffect(()=>{ load(); },[]);

  const stats = countByStatus(projects);

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>My Portfolio</h2>
        <div className="muted">Welcome back, {user?.name}</div>

        <div className="grid" style={{marginTop:16}}>
          <div className="card stat"><div className="muted">Total Projects</div><div style={{fontSize:36,fontWeight:800}}>{stats.total}</div></div>
          <div className="card stat"><div className="muted">Approved</div><div style={{fontSize:36,fontWeight:800,color:'var(--green)'}}>{stats.approved}</div></div>
          <div className="card stat"><div className="muted">Under Review</div><div style={{fontSize:36,fontWeight:800,color:'#2563eb'}}>{stats.pending}</div></div>
          <div className="card stat"><div className="muted">Drafts</div><div style={{fontSize:36,fontWeight:800}}>{stats.drafts}</div></div>
        </div>

        <div className="row" style={{justifyContent:'space-between',alignItems:'center',marginTop:18}}>
          <h3>My Projects</h3>
          <button className="button primary" onClick={()=>setOpen(true)}>＋ New Project</button>
        </div>

        {projects.length===0 ? (
          <div className="card center" style={{minHeight:160}}>No projects yet. Create your first project!</div>
        ) : (
          <div className="list">
            {projects.map(p=>(
              <div className="item" key={p.id}>
                <img src={p.image} alt="project"/>
                <div className="meta">
                  <div style={{display:'flex',justifyContent:'space-between'}}>
                    <strong>{p.title}</strong>
                    <span className={"status " + (p.status==='Approved'?'approved':p.status==='Needs Revision'?'revision':'pending')}>{p.status}</span>
                  </div>
                  <div className="muted">{p.description}</div>
                  <div className="row" style={{marginTop:8}}>
                    {p.tags?.map(t=><span key={t} className="badge">#{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        open={open}
        onClose={()=>setOpen(false)}
        onCreate={(data)=>{ addProject(data, user.email); setOpen(false); load(); }}
      />
    </div>
  );
}
