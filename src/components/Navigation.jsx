import React from 'react';
import './Navigation.css';

const TABS = [
  'Tổng Hợp',
  'Điểm Danh',
  'Tiến Độ',
  'Điểm',
  'Sức Khỏe',
  'Ăn Uống',
  'Phát Triển',
  'Camera Giám Sát'
];

function Navigation({ activeTab, onTabChange }) {
  return (
    <nav className="nav-container">
      <ul className="nav-list">
        {TABS.map((tab) => (
          <li key={tab} className="nav-item">
            <button
              className={`nav-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => onTabChange(tab)}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
