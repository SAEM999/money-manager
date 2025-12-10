import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }){
  return (
    <header className="navbar">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div className="brand">MoneyMaster</div>
          <nav className="nav-links" style={{marginLeft:12}}>
            <Link to="/">Home</Link>
            <Link to="/about" style={{marginLeft:12}}>About</Link>
            <Link to="/feedback" style={{marginLeft:12}}>Feedback</Link>
          </nav>
        </div>

        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          {!user ? (
            <>
              <Link to="/login" className="nav-cta btn btn-ghost">Login</Link>
              <Link to="/register" className="nav-cta btn btn-primary">Sign up</Link>
            </>
          ) : (
            <>
              <div style={{fontSize:14}}>Hi, <strong>{user.name}</strong></div>
              <button onClick={onLogout} className="btn btn-ghost">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
