import React from "react";
import { useNavigate } from "react-router-dom";
import "./EtudiantPage.css";

function EtudiantPage() {
  const navigate = useNavigate();

  return (
    <div className="etudiant-container">
      <button className="etudiant-btn-back" onClick={() => navigate("/")}>
        ← Déconnexion
      </button>

      <h1>Bienvenue Étudiant</h1>

      <div className="etudiant-button-grid">
        <button className="etudiant-btn" onClick={() => navigate("/etudiant/consulter-classe")}>
          Consulter Classe
        </button>
        <button className="etudiant-btn" onClick={() => navigate("/etudiant/consulter-notes")}>
          Consulter Notes
        </button>
        <button className="etudiant-btn" onClick={() => navigate("/etudiant/resultat")}>
          Résultat
        </button>
      </div>
    </div>
  );
}

export default EtudiantPage;
