import React from "react";
import { useNavigate } from "react-router-dom";
import "./EtudiantPage.css";

function ConsulterClasse() {
  const navigate = useNavigate();
  const classes = [
    { id: 1, nom: "Math", prof: "M. Ali" },
    { id: 2, nom: "Physique", prof: "Mme. Sarra" },
    { id: 3, nom: "Informatique", prof: "M. Mohamed" },
  ];

  return (
    <div className="etudiant-container">
      <button className="etudiant-btn-back" onClick={() => navigate(-1)}>
        ← Retour
      </button>

      <h1>Mes Classes</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Matière</th>
            <th>Professeur</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nom}</td>
              <td>{c.prof}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConsulterClasse;
