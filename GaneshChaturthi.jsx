import React from "react";
import tapLogo from "../assets/TAP Logo.png";
import ganeshaBackground from "../assets/ganesha_7196965.png";

const GaneshChaturthi = () => {
  const showCard = () => {
    document.querySelector('.round-button').style.display = 'none';
    document.querySelector('.ganesh-card').style.display = 'block';
  };

  const hideCard = () => {
    document.querySelector('.ganesh-card').style.display = 'none';
    document.querySelector('.round-button').style.display = 'flex';
  };

  return (
    <div className="page-background">
      <link
        href="https://fonts.googleapis.com/css2?family=Product+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div className="round-button" onClick={showCard}>
        <div className="button-content">
          <div className="ganesha-emoji">🐘</div>
          <div className="button-text">Click Me</div>
        </div>
      </div>

      <div className="ganesh-card" style={{ display: "none" }}>
        <button className="close-button" onClick={hideCard}>
          ×
        </button>

        <div className="ganesha-symbol">🕉️</div>

        <div className="card-content">
          <h1>Happy</h1>
          <h2>Ganesh</h2>
          <h3>CHATURTHI</h3>

          <div className="company-logo">
            <p className="from-text">from</p>
            <img src={tapLogo} alt="TAP Academy Logo" />
          </div>

          <p className="blessing">✨ Ganpati Bappa Morya ✨</p>
          <p className="sub-text">
            May Lord Ganesha bless you with wisdom and prosperity
          </p>
        </div>
      </div>

      <style>{`
        .page-background {
          min-height: 100vh;
          background: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .ganesh-card {
          background: white url(${ganeshaBackground}) center/cover no-repeat;
          border-radius: 20px;
          box-shadow: 
            0 15px 35px rgba(0, 0, 0, 0.5),
            0 0 30px rgba(255, 215, 0, 0.6),
            0 0 60px rgba(255, 215, 0, 0.4);
          padding: 40px;
          text-align: center;
          max-width: 400px;
          width: 100%;
          position: relative;
          transition: all 0.4s ease;
        }

        .ganesh-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.6),
            0 0 40px rgba(255, 215, 0, 0.8),
            0 0 80px rgba(255, 215, 0, 0.6);
        }
        
        .ganesh-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.92);
          border-radius: 20px;
          z-index: 1;
        }

        .round-button {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: linear-gradient(45deg, #FFD700, #FFA500);
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(255, 165, 0, 0.4);
          transition: transform 0.3s ease;
          display: flex;
        }

        .round-button:hover {
          transform: scale(1.1);
        }

        .button-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          width: 100%;
        }

        .ganesha-emoji {
          font-size: 50px;
          margin-bottom: 5px;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .button-text {
          color: white;
          font-size: 16px;
          font-weight: bold;
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .close-button {
          position: absolute;
          top: 15px;
          right: 20px;
          background: none;
          border: none;
          font-size: 30px;
          color: #999;
          cursor: pointer;
          z-index: 3;
        }

        .close-button:hover {
          color: #333;
        }

        .company-logo {
          margin: 20px 0;
          text-align: center;
        }

        .company-logo img {
          width: 155px;
          height: auto;
          opacity: 0.9;
        }

        .from-text {
          color: #666;
          font-size: 0.9rem;
          margin: 0 0 5px 0;
          font-style: italic;
          font-family: 'Product Sans', Arial, sans-serif;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        }

        .ganesha-symbol {
          font-size: 80px;
          margin-bottom: 20px;
          position: relative;
          z-index: 2;
        }

        .card-content {
          position: relative;
          z-index: 2;
        }

        .company-logo {
          position: relative;
          z-index: 2;
        }

        .card-content h1 {
          color: #D2691E;
          font-size: 2.8rem;
          margin: 10px 0;
          font-weight: 500;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
          letter-spacing: 1px;
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .card-content h2 {
          color: #B8860B;
          font-size: 4rem;
          margin: 5px 0;
          font-weight: bold;
          font-style: italic;
          text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.6);
          letter-spacing: 2px;
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .card-content h3 {
          color: #8B4513;
          font-size: 1.8rem;
          margin: 5px 0 20px 0;
          letter-spacing: 4px;
          font-weight: 600;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .blessing {
          color: #B8860B;
          font-size: 1.4rem;
          margin: 15px 0;
          font-weight: 700;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
          font-family: 'Product Sans', Arial, sans-serif;
        }

        .sub-text {
          color: #2C2C2C;
          font-size: 1.1rem;
          font-style: italic;
          margin-top: 15px;
          font-weight: 500;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
          font-family: 'Product Sans', Arial, sans-serif;
        }
      `}</style>
    </div>
  );
};

export default GaneshChaturthi;
