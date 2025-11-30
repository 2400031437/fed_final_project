import React from "react";

export default function Landing({ onNav }) {
  return (
    <>
      <div className="header-hero">
        <div className="header-inner">
          <h1 className="header-title">Showcase Your Academic Journey</h1>
          <p className="header-sub">
            Students upload work, teachers review and approve projects.
          </p>

          <div className="flex" style={{ justifyContent: "center", marginTop: 20 }}>
            <button className="btn" onClick={() => onNav("student-auth")}>
              Get Started
            </button>

            <button className="btn light" onClick={() => onNav("admin-auth")}>
              Admin Login
            </button>
          </div>

          <div className="header-badges">
            <button onClick={() => onNav("student-auth")} className="link-btn">
              Student Portfolios
            </button>
            <button onClick={() => onNav("student-auth")} className="link-btn">
              Project Files
            </button>
            <button onClick={() => onNav("admin-auth")} className="link-btn">
              Admin Review
            </button>
          </div>
        </div>
      </div>

      <div className="app-shell">
        <div className="card">
          <h3>Platform Overview</h3>
          <p className="small">
            Students maintain a portfolio of projects with documents and slides.
            Admins have a separate dashboard to review every submission, change
            status, and track overall progress.
          </p>
        </div>
      </div>
    </>
  );
}
