// WelcomePage.jsx
import React from 'react';
import './welcome.css'; // Import du fichier CSS

const WelcomePage = () => {
const styles = {
  color: 'blue',
  backgroundColor: 'lightgray',
  padding: '10px',
  display:'bloc'
};
return (
  <div className="welcome-container">
    <div className="content">
      <h1 className="title"  style={styles}>Bienvenue sur notre plateforme</h1>
      <p className="subtitle" style={styles}>Découvrez une expérience unique...</p>
      <button className="cta-button">Commencer</button>
    </div>
    
    <div className="background-shape"></div>
    
    <h1> check name</h1>
  </div>
);
};

export default WelcomePage;