import React from 'react';
export default function About(){
  return (
    <div className="container" style={{paddingTop:28}}>
      <div className="card">
        <h2>About MoneyMaster</h2>
        <p className="p-muted" style={{marginTop:8}}>
          MoneyMaster is a demo frontend-first money manager built to show how users can plan monthly income, track fixed recurring costs like rent and EMIs, and reach savings goals. This app demonstrates UX patterns: recurring payment management, budget planner, goal tracker and insights.
        </p>
      </div>
    </div>
  );
}
