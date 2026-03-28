import React from 'react';
import SummaryCard from '../components/SummaryCard';
import OverviewCard from '../components/OverviewCard';
import ListItem from '../components/ListItem';
import './DashboardView.css';

function DashboardView() {
  return (
    <div className="dashboard-view layout-fade-in">
      {/* Top 4 Summary Cards */}
      <section className="summary-cards-section">
        <SummaryCard value="0" label="Có Mặt" />
        <SummaryCard value="0" label="Vắng" />
        <SummaryCard value="-" label="Điểm TB" />
        <SummaryCard value="0" label="Tổng Ghi Chú" />
      </section>

      {/* Baby Overview Section */}
      <section className="overview-section">
        <div className="overview-header">
          <h2>Tổng Quan Bé Yêu</h2>
        </div>
        <div className="overview-cards-grid">
          <OverviewCard title="Chiều Cao Mới Nhất" value="-" theme="blue" fullWidth={true} />
          <OverviewCard title="Cân Nặng Mới Nhất" value="-" theme="orange" fullWidth={true} />
        </div>
        <div className="overview-health-card">
          <OverviewCard title="Sức Khỏe Gần Đây" value="-" theme="green" fullWidth={true} />
        </div>
      </section>

      {/* List Items Section */}
      <section className="list-items-section">
        <ListItem icon="📊" text="Thống Kê Điểm Thi" />
        <ListItem icon="🎯" text="Tiến Độ Học Tập Gần Đây" />
        <ListItem icon="🍽️" text="Các Bữa Ăn Gần Đây" />
        <ListItem icon="📝" text="Hoạt Động Hôm Nay" />
      </section>
    </div>
  );
}

export default DashboardView;
