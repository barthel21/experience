import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import PrimaryExperience from './experiences/PrimaryExperience.jsx';
import SecondaryExperience from './experiences/SecondaryExperience.jsx';

const navStyle = {
  position: 'fixed',
  top: 16,
  right: 16,
  zIndex: 2000,
  display: 'flex',
  gap: '0.5rem',
  padding: '0.4rem',
  borderRadius: '999px',
  background: 'rgba(10, 10, 12, 0.65)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
};

const linkStyle = ({ isActive }) => ({
  color: isActive ? '#0a0a0c' : '#ffffff',
  background: isActive ? '#00FF9D' : 'transparent',
  textDecoration: 'none',
  fontFamily: "'Inter', -apple-system, sans-serif",
  fontWeight: 600,
  fontSize: '0.75rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  padding: '0.5rem 0.85rem',
  borderRadius: '999px',
  transition: 'all 0.2s ease',
});

const App = () => (
  <BrowserRouter>
    <nav style={navStyle}>
      <NavLink to="/" style={linkStyle}>
        Expérience A
      </NavLink>
      <NavLink to="/alt" style={linkStyle}>
        Expérience B
      </NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<PrimaryExperience />} />
      <Route path="/alt" element={<SecondaryExperience />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
