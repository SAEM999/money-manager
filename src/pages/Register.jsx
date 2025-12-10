import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register({ onRegister }){
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [income, setIncome] = React.useState('');
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if(!email.includes('@')) return alert('Enter valid email');
    onRegister({ name: name || email.split('@')[0], email, monthlyIncome: Number(income) || 25000 });
    nav('/dashboard');
  };

  return (
    <div className="container" style={{paddingTop:40}}>
      <div className="card" style={{maxWidth:640,margin:'0 auto'}}>
        <h3>Create Account</h3>
        <form onSubmit={submit} style={{display:'grid',gap:10,marginTop:12}}>
          <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}/>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
          <input placeholder="Monthly income (₹)" value={income} onChange={e=>setIncome(e.target.value)}/>
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-primary" type="submit">Create</button>
            <button type="button" className="btn" onClick={()=>nav('/login')}>Back to login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
