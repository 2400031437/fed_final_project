
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Landing(){
  const nav = useNavigate();
  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Showcase Your Academic Journey</h1>
          <p>A modern platform for students to build and manage their academic portfolios</p>
          <div className="center" style={{gap:12}}>
            <Link className="button primary" to="/auth?tab=signup">Get Started →</Link>
            <button className="button ghost" onClick={()=>nav('/auth?tab=login&role=admin')}>Admin Login</button>
          </div>
        </div>
      </section>

      <div className="container">
        <h2>Everything You Need</h2>
        <div className="grid" style={{marginTop:16}}>
          <div className="card">
            <div className="badge">🎓</div>
            <h3>Student Portfolios</h3>
            <div className="muted">Create stunning portfolios to showcase your academic projects and achievements.</div>
          </div>
          <div className="card">
            <div className="badge">🎒</div>
            <h3>Project Management</h3>
            <div className="muted">Organize and track your projects with an intuitive management system.</div>
          </div>
          <div className="card">
            <div className="badge">🛡️</div>
            <h3>Admin Review</h3>
            <div className="muted">Streamlined review process for educators to provide feedback and approvals.</div>
          </div>
        </div>

        <div className="footer-cta center col">
          <h2>Ready to Build Your Portfolio?</h2>
          <p className="muted">Join today and start showcasing your academic excellence</p>
          <Link className="button primary" to="/auth?tab=signup">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
