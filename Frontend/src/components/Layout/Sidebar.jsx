import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  SpaceDashboard,
  Timeline,
  EmojiEvents,
  BarChart,
  Groups,
  Restore,
  Settings,
  HelpOutline
} from '@mui/icons-material';

const menuItems = [
  { path: '/', name: 'Dashboard', icon: <SpaceDashboard /> },
  { path: '/predict', name: 'Score Predictor', icon: <Timeline /> },
  { path: '/predict-winner', name: 'Winner Predictor', icon: <EmojiEvents /> },
  { path: '/analysis', name: 'Match Analysis', icon: <BarChart /> },
  { path: '/history', name: 'History', icon: <Restore /> },
];

const Sidebar = () => {
  return (
    <aside style={{
      width: '240px',
      position: 'fixed',
      left: '20px',
      top: '120px',
      bottom: '20px',
      zIndex: 900,
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 12px'
    }} className="glass">
      <div style={{ padding: '0 12px 24px', marginBottom: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
          Navigation
        </span>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '14px',
                  textDecoration: 'none',
                  color: isActive ? 'white' : 'var(--text-muted)',
                  background: isActive ? 'rgba(74, 222, 128, 0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(74, 222, 128, 0.2)' : '1px solid transparent',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  fontWeight: isActive ? '600' : '500'
                })}
              >
                {/* Clone icon to apply dynamic styling based on NavLink state would be better in a separate component but this works for now */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {item.icon}
                </div>
                <span style={{ fontSize: '0.9rem' }}>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{
        marginTop: 'auto',
        paddingTop: '20px',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <NavLink
          to="/settings"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '12px',
            color: isActive ? 'white' : 'var(--text-muted)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'all 0.3s',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent'
          })}
        >
          <Settings style={{ fontSize: '1.2rem' }} />
          <span>Settings</span>
        </NavLink>
        <NavLink
          to="/help"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '12px',
            color: isActive ? 'white' : 'var(--text-muted)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'all 0.3s',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent'
          })}
        >
          <HelpOutline style={{ fontSize: '1.2rem' }} />
          <span>Help</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;