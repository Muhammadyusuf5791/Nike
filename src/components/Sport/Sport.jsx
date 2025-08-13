import React from "react";
import "./Sport.css";
import Data from "../../assets/Data";

const Sport = () => {
  const sport = Data[0].sport;
  return (
    <div className="sport">
      <div className="sport-container">
        {sport.map(item => (
          <div key={item.id} className="sport-card">
            <img src={item.image} alt={item.heading1} />
            <h2>{item.heading2}</h2>
            <h1>{item.heading1}</h1>
            <button>{item.button}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sport;
