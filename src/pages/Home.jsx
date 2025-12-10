import React from 'react';
import { Link } from 'react-router-dom';
import SmallCard from '../Components/SmallCard';
import { sampleProfile, sampleRecurrings, sampleExpenses, sampleGoals } from '../data/sampleData';
import { calcTotal, monthlyLeft } from '../utils/calculations';

export default function Home({ user }){
  // local runtime state to preview functionality
  const [profile] = React.useState(sampleProfile);
  const [recurrings] = React.useState(sampleRecurrings);
  const [expenses] = React.useState(sampleExpenses);
  const [goals] = React.useState(sampleGoals);

  const totalFixed = calcTotal(recurrings);
  const totalVar = calcTotal(expenses);
  const left = monthlyLeft(profile.monthlyIncome, recurrings, expenses);

  return (
    <main>
      {/* HERO / Index section — like page 1 */}
      <section className="section fullscreen">
        <div className="container hero card fade-up">
          <div style={{flex:1}}>
            <h1 style={{fontSize:34, marginBottom:12}}>Take control of your money — every month.</h1>
            <p className="p-muted" style={{marginBottom:18}}>
              Plan fixed bills, manage EMIs, allocate budgets, and reach savings goals — all in one modern dashboard.
            </p>
            <div style={{display:'flex',gap:12}}>
              <Link to="/dashboard" className="btn btn-primary">Open Dashboard</Link>
              <a href="#recurrings" className="btn btn-ghost">See Recurring Bills</a>
            </div>
          </div>

          <div style={{width:360}}>
            <div className="card">
              <div style={{fontSize:12,color:'#6b7280'}}>Monthly Income</div>
              <div style={{fontSize:20,fontWeight:700,marginTop:8}}>₹{profile.monthlyIncome.toLocaleString()}</div>
              <div style={{marginTop:10,color:'#6b7280',fontSize:13}}>Available after fixed & variable: <strong>₹{left.toLocaleString()}</strong></div>
            </div>
            <div style={{height:12}} />
            <div className="card" style={{marginTop:12}}>
              <div style={{display:'flex',gap:8}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:'#6b7280'}}>Fixed monthly</div>
                  <div style={{fontSize:18,fontWeight:700}}>₹{totalFixed.toLocaleString()}</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:'#6b7280'}}>Variable</div>
                  <div style={{fontSize:18,fontWeight:700}}>₹{totalVar.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recurring bills section — like page 2 */}
      <section id="recurrings" className="section">
        <div className="container">
          <h2 style={{marginBottom:12}}>Recurring Bills & EMIs</h2>
          <p className="p-muted">Add rent, EMIs and recurring subscriptions. We’ll highlight when a big payment is due.</p>
          <div style={{height:14}} />
          <div className="grid cols-3">
            {recurrings.map(r => (
              <div key={r.id} className="card">
                <div style={{fontSize:13,color:'#6b7280'}}>{r.title}</div>
                <div style={{fontWeight:700,fontSize:18}}>₹{r.amount.toLocaleString()}</div>
                <div style={{marginTop:8,color:'#9ca3af',fontSize:13}}>Due day: {r.day}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Budget planner section — like page 3 */}
      <section className="section">
        <div className="container">
          <h2>Budget Planner</h2>
          <p className="p-muted">Set monthly category limits and get alerts when you’re close to overspending.</p>
          <div style={{height:12}}/>
          <div className="grid cols-3">
            <SmallCard title="Groceries limit" value="₹6,000" muted="Spent ₹4,500" />
            <SmallCard title="Transport limit" value="₹2,000" muted="Spent ₹1,000"/>
            <SmallCard title="Entertainment" value="₹1,500" muted="Spent ₹650"/>
          </div>
        </div>
      </section>

      {/* Goals & Savings section — like page 4 */}
      <section className="section">
        <div className="container">
          <h2>Savings Goals</h2>
          <p className="p-muted">Track progress & priorities.</p>
          <div style={{height:12}}/>
          <div className="grid cols-3">
            {goals.map(g=> (
              <div key={g.id} className="card">
                <div style={{fontSize:13,color:'#6b7280'}}>{g.title}</div>
                <div style={{fontWeight:700,fontSize:18,marginTop:6}}>₹{g.saved.toLocaleString()} / ₹{g.target.toLocaleString()}</div>
                <div style={{marginTop:8,height:8,background:'#eef2ff',borderRadius:6}}>
                  <div style={{width:`${Math.min(100,(g.saved/g.target)*100)}%`,height:8,background:'linear-gradient(90deg,#6c5ce7,#00b894)',borderRadius:6}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights / Mini charts / CTA — like page 5 */}
      <section className="section">
        <div className="container">
          <h2>Insights</h2>
          <p className="p-muted">Monthly trends & quick actionable tips</p>

          <div style={{height:12}} />
          <div className="card">
            <p style={{fontSize:14,fontWeight:700}}>Tip</p>
            <p className="p-muted">Try moving ₹1,000 to emergency savings monthly — within 3 months your fund will increase by ₹3,000.</p>
          </div>
        </div>
      </section>
    </main>
  );
}


