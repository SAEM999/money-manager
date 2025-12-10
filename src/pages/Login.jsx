import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }){
  const [email, setEmail] = React.useState('');
  const [pass, setPass] = React.useState('');
  const [error, setError] = React.useState('');
  const nav = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    // mock validation
    if(!email.includes('@') || pass.length < 4){
      setError('Enter valid email and password (min 4 chars)');
      return;
    }
    onLogin({ name: email.split('@')[0], email });
    nav('/dashboard');
  };

  return (
    <div className="container" style={{paddingTop:40}}>
      <div style={{maxWidth:560,margin:'0 auto'}} className="card">
        <h3>Login to MoneyMaster</h3>
        <form onSubmit={handle} style={{marginTop:12,display:'grid',gap:10}}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
          {error && <div style={{color:'crimson'}}>{error}</div>}
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-primary" type="submit">Login</button>
            <button className="btn" type="button" onClick={()=>nav('/register')}>Register</button>
          </div>
        </form>
      </div>
    </div>
  );
}
