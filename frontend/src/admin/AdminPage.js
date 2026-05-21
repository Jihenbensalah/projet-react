import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminPage.css";

function AdminPage() {
  const navigate = useNavigate();

  return (
    <div className="admin-container">
      <button className="admin-btn-back" onClick={() => navigate("/login")}>
        ← Déconnexion
      </button>

      <h1>Tableau de Bord Administrateur</h1>

      <div className="admin-card-grid">
        <Link to="/admin/ajouter-etudiant" className="admin-card">
          <div className="admin-card-content">
            <h2>Étudiants</h2>
            <p>Ajouter / Modifier / Supprimer des étudiants</p>
          </div>
        </Link>

        <Link to="/admin/ajouter-rattrapage" className="admin-card">
          <div className="admin-card-content">
            <h2>Rattrapages</h2>
            <p>Gérer les séances de rattrapage</p>
          </div>
        </Link>

        <Link to="/admin/ajouter-evenement" className="admin-card">
          <div className="admin-card-content">
            <h2>Événements</h2>
            <p>Ajouter / Modifier / Supprimer des événements</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default AdminPage;
