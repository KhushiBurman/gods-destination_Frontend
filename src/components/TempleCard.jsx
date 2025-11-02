import React from 'react';

export default function TempleCard({ temple, onView }) {
  return (
    <div className="card">
      <h3>{temple.name}</h3>
      <div className="small">{temple.state} • {temple.deity}</div>
      <p className="small">{temple.description}</p>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:8}}>
        <div className="small">Score: { (temple.score || 0).toFixed(2) }</div>
        <button className="input" onClick={() => onView(temple.id)}>View</button>
      </div>
    </div>
  );
}
