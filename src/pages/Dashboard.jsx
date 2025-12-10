import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import SmallCard from '../Components/SmallCard';
import FloatingAddButton from '../Components/FloatingAddButton';
import { sampleProfile, sampleRecurrings, sampleExpenses, sampleGoals } from '../data/sampleData';
import { calcTotal } from '../utils/calculations';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

export default function Dashboard(){
  const [profile] = React.useState(sampleProfile);
  const [recurrings] = React.useState(sampleRecurrings);
  const [expenses] = React.useState(sampleExpenses);
  const [goals] = React.useState(sampleGoals);

  const totalFixed = calcTotal(recurrings);
  const totalVar = calcTotal(expenses);
  const balance = profile.monthlyIncome - totalFixed - totalVar;

  const data = {
    labels: ['Week 1','Week 2','Week 3','Week 4'],
    datasets: [{ label:'Expenses', data: [8000, 4200, 5200, 4200], backgroundColor: 'rgba(108,92,231,0.8)' }]
  };

  return (
    <div className="container" style={{paddingTop:28}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Dashboard</h2>
        <div className="p-muted">Welcome back, <strong>{profile.name}</strong></div>
      </div>

      <div style={{height:18}}/>

      <div className="grid cols-3">
        <SmallCard title="Income" value={`₹${profile.monthlyIncome.toLocaleString()}`} muted="Monthly income"/>
        <SmallCard title="Fixed cost" value={`₹${totalFixed.toLocaleString()}`} muted="Recurrings & EMIs"/>
        <SmallCard title="Balance left" value={`₹${balance.toLocaleString()}`} muted="After expenses"/>
      </div>

      <div style={{height:18}} />
      <div className="card">
        <h3>Expenses this month</h3>
        <div style={{maxWidth:800,marginTop:12}}>
          <Bar data={data} />
        </div>
      </div>

      <div style={{height:18}} />
      <div className="card">
        <h3>Recent transactions</h3>
        <ul style={{marginTop:12,display:'grid',gap:8}}>
          {expenses.map(x => <li key={x.id} style={{display:'flex',justifyContent:'space-between'}}>{x.title}<span>₹{x.amount}</span></li>)}
        </ul>
      </div>

      <FloatingAddButton onClick={()=>alert('Add expense action (mock)')} />
    </div>
  );
}
