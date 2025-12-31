import React, { useState } from 'react';

const DashboardApp = () => {
  const [stats] = useState({
    totalUsers: 1250,
    totalOrders: 3420,
    revenue: 125000,
    activeProducts: 45,
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard Application</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        marginTop: '20px' 
      }}>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#e3f2fd', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>总用户数</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{stats.totalUsers}</p>
        </div>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f3e5f5', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#7b1fa2' }}>总订单数</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{stats.totalOrders}</p>
        </div>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#e8f5e9', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#388e3c' }}>总收入</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>¥{stats.revenue.toLocaleString()}</p>
        </div>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#fff3e0', 
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#f57c00' }}>活跃产品</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{stats.activeProducts}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardApp;

