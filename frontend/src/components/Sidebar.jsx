import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role }) => {
  return (
    <aside className="sidebar">
      <ul>
        {role === 'teacher' && (
          <>
            <li><Link to="/teacher">Dashboard</Link></li>
            <li><Link to="/teacher/classes">My Classes</Link></li>
          </>
        )}
        {role === 'student' && (
          <>
            <li><Link to="/student">Dashboard</Link></li>
            <li><Link to="/student/scan">Scan QR</Link></li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
