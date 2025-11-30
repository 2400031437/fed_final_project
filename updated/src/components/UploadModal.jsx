import React, { useEffect, useState } from 'react'
import { addUploadForProject, listUploadsForProject, removeUpload } from '../store'

export default function UploadModal({ projectId, onClose }){
  const [uploads,setUploads]=useState([])

  const load=()=>setUploads(listUploadsForProject(projectId))
  useEffect(load,[projectId])

  const handleUpload=e=>{
    const file=e.target.files[0]
    if(!file) return
    const meta={
      id: Date.now(),
      name: file.name,
      type: file.type || 'file',
      size: (file.size/1024).toFixed(1)+' KB',
      uploadedAt: new Date().toLocaleString()
    }
    addUploadForProject(projectId, meta)
    load()
    e.target.value=null
  }

  const del=id=>{
    if(!confirm('Delete this file?')) return
    removeUpload(projectId,id)
    load()
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Upload Files for Project</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <p className="small">Upload PDFs, Word docs, PPTs, or images related to this project.</p>
        <input type="file" onChange={handleUpload}
          accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png" />
        <table className="table" style={{marginTop:16}}>
          <thead>
            <tr><th>Name</th><th>Type</th><th>Size</th><th>Uploaded</th><th></th></tr>
          </thead>
          <tbody>
            {uploads.length===0 && <tr><td colSpan="5">No files uploaded yet.</td></tr>}
            {uploads.map(f=>(
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.type}</td>
                <td>{f.size}</td>
                <td>{f.uploadedAt}</td>
                <td>
                  <button className="btn danger" onClick={()=>del(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
