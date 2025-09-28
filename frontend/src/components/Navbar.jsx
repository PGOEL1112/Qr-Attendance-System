import React from 'react';

const Navbar = ({ role }) => {
  return (
    <nav className="navbar">
      <h1>QR Attendance</h1>
      <div>
        <span>{role}</span>
        <button onClick={() => { localStorage.removeItem('token'); window.location.href='/'; }}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
