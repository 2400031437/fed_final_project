
import React, { useState } from 'react';

export default function ProjectModal({open,onClose,onCreate}){
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [category,setCategory]=useState('');
  const [tags,setTags]=useState('');
  const [image,setImage]=useState('');

  if(!open) return null;
  const submit=()=>{
    if(!title.trim()) return alert('Title required');
    onCreate({title,description,category,tags,image});
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <header>
          <h3>Create New Project</h3>
          <button className="close" onClick={onClose}>×</button>
        </header>
        <div className="col">
          <input className="input" placeholder="Project Title" value={title} onChange={e=>setTitle(e.target.value)}/>
          <textarea className="textarea" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/>
          <input className="input" placeholder="Category (e.g., Web, ML, Design)" value={category} onChange={e=>setCategory(e.target.value)}/>
          <input className="input" placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)}/>
          <input className="input" placeholder="Image URL (optional)" value={image} onChange={e=>setImage(e.target.value)}/>
          <button className="button primary" onClick={submit}>Create Project</button>
        </div>
      </div>
    </div>
  );
}
