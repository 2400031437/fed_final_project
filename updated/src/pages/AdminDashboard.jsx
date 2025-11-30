import React, { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import { listProjects, setProjectStatus, getProject, listUploadsForProject } from '../store'

const FILTERS = ['All Projects','Pending Review','Approved','Needs Revision']

export default function AdminDashboard({ onNav }){
  const [projects,setProjects]=useState([])
  const [filter,setFilter]=useState('All Projects')
  const [view,setView]=useState('list')
  const [selectedId,setSelectedId]=useState(null)

  const load = () => setProjects(listProjects())
  useEffect(load, [])

  const filtered = useMemo(()=>{
    if(filter==='All Projects') return projects
    return projects.filter(p=>p.status===filter)
  }, [projects,filter])

  const count = status => projects.filter(p=>p.status===status).length

  const openDetail = id => {
    setSelectedId(id)
    setView('detail')
  }

  const backToList = () => {
    setView('list')
    setSelectedId(null)
    load()
  }

  const quickSet = (id,status) => {
    setProjectStatus(id,status)
    load()
  }

  if(view==='detail' && selectedId){
    const proj = getProject(selectedId)
    const uploads = listUploadsForProject(selectedId)
    if(!proj){
      return (
        <div className="app-shell">
          <Navbar onNav={onNav} />
          <div className="card">
            <p>Project not found.</p>
            <button className="btn light" onClick={backToList}>Back</button>
          </div>
        </div>
      )
    }
    const setStatus = status => {
      setProjectStatus(selectedId,status)
      alert('Status updated to '+status)
    }
    return (
      <div className="app-shell">
        <Navbar onNav={onNav} />
        <div className="card">
          <button className="link-btn" onClick={backToList}>← Back to Admin Dashboard</button>
          <h2>Review Project</h2>
          <p className="small">Student: {proj.studentName}</p>
          <p><b>Title:</b> {proj.title}</p>
          <p><b>Category:</b> {proj.category || '-'}</p>
          <p><b>Tags:</b> {proj.tags || '-'}</p>
          <p><b>Description:</b><br/>{proj.description || '-'}</p>
          <p><b>Status:</b> <span className="badge">{proj.status}</span></p>
          <div className="flex" style={{marginTop:10}}>
            <button className="btn light" onClick={()=>setStatus('Pending Review')}>Mark Pending</button>
            <button className="btn" onClick={()=>setStatus('Approved')}>Approve</button>
            <button className="btn danger" onClick={()=>setStatus('Needs Revision')}>Needs Revision</button>
          </div>
        </div>
        <div className="card">
          <h3 className="section-title">Uploaded Files</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Type</th><th>Size</th><th>Uploaded</th></tr></thead>
            <tbody>
              {uploads.length===0 && <tr><td colSpan="4">No files uploaded for this project.</td></tr>}
              {uploads.map(f=>(
                <tr key={f.id}>
                  <td>{f.name}</td>
                  <td>{f.type}</td>
                  <td>{f.size}</td>
                  <td>{f.uploadedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <Navbar onNav={onNav} />
      <div className="card">
        <h2>Admin Dashboard</h2>
        <p className="small">Manage student submissions</p>
        <div className="kpi-grid">
          <div className="card kpi-card"><div className="small">Total Submissions</div><h3>{projects.length}</h3></div>
          <div className="card kpi-card"><div className="small">Pending Review</div><h3>{count('Pending Review')}</h3></div>
          <div className="card kpi-card"><div className="small">Approved</div><h3 style={{color:'#16a34a'}}>{count('Approved')}</h3></div>
          <div className="card kpi-card"><div className="small">Needs Revision</div><h3 style={{color:'#d97706'}}>{count('Needs Revision')}</h3></div>
        </div>
      </div>

      <div className="card">
        <div className="flex" style={{justifyContent:'space-between',marginBottom:8}}>
          <h3 className="section-title">Project Submissions</h3>
          <select value={filter} onChange={e=>setFilter(e.target.value)}>
            {FILTERS.map(f=><option key={f} value={f}>{f}</option>)}
          </select>
        </div>
        {filtered.length===0 && <p className="small">No projects to review.</p>}
        {filtered.map(p=>(
          <div key={p.id} className="project-row">
            <div className="project-main">
              <div className="project-title" onClick={()=>openDetail(p.id)} style={{cursor:'pointer'}}>
                {p.title}
              </div>
              <div className="small">{p.studentName}</div>
            </div>
            <div className="project-actions">
              <button className="btn light" onClick={()=>quickSet(p.id,'Pending Review')}>Mark Pending</button>
              <button className="btn" onClick={()=>quickSet(p.id,'Approved')}>Approve</button>
              <button className="btn light" onClick={()=>quickSet(p.id,'Needs Revision')}>Needs Revision</button>
            </div>
            <div className="status-text" onClick={()=>openDetail(p.id)} style={{cursor:'pointer'}}>
              {p.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
