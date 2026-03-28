import React from 'react';
import './ListItem.css';

function ListItem({ icon, text }) {
  return (
    <div className="list-item">
      <span className="list-icon">{icon}</span>
      <span className="list-text">{text}</span>
    </div>
  );
}

export default ListItem;
