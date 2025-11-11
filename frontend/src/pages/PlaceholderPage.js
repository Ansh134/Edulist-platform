// src/pages/PlaceholderPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './PlaceholderPage.css';

const PlaceholderPage = ({ title, description, icon }) => {
  return (
    <div className="placeholder-page">
      <div className="placeholder-content">
        <div className="placeholder-icon">{icon}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="placeholder-actions">
          <Link to="/user/dashboard" className="btn btn-primary">
            ← Back to Dashboard
          </Link>
          <button className="btn btn-secondary" onClick={() => window.history.back()}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;