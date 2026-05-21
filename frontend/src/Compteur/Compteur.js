import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Compteur.css";

function Compteur() {
  const [count, setCount] = useState(0);
  const [timer, setTimer] = useState(null);

  const navigate = useNavigate();

  const start = () => {
    if (!timer) {
      const newTimer = setInterval(() => {
        setCount((oldCount) => oldCount + 1);
      }, 1000);

      setTimer(newTimer);
    }
  };

  const stop = () => {
    clearInterval(timer);
    setTimer(null);
  };

  const handleLogout = () => {
    stop();
    navigate("/login");
  };

  return (
    <div className="container">
      <h1>Compteur de temps</h1>
      <p>{count} secondes</p>
      <button onClick={start}>Démarrer</button>
      <button onClick={stop}>Arrêter</button>
      <div>      
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Compteur;
