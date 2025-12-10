import React from 'react';
export default function Feedback(){
  const [s, setS] = React.useState('');
  const send = (e) => { e.preventDefault(); alert('Thanks — feedback sent'); setS(''); };
  return (
    <div className="container" style={{paddingTop:28}}>
      <div className="card">
        <h3>Feedback</h3>
        <form onSubmit={send} style={{display:'grid',gap:10,marginTop:12}}>
          <input placeholder="Your name" />
          <input placeholder="Email" />
          <textarea placeholder="Your feedback" value={s} onChange={e=>setS(e.target.value)} />
          <button className="btn btn-primary">Send feedback</button>
        </form>
      </div>
    </div>
  );
}
