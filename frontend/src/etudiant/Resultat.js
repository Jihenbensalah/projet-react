import React from "react";
import { useNavigate } from "react-router-dom";
import "./EtudiantPage.css";

function Resultat() {
  const navigate = useNavigate();
  const resultat = [
    { id: 1, matiere: "Math", note: 18, resultat: "Admis" },
    { id: 2, matiere: "Physique", note: 15, resultat: "Admis" },
    { id: 3, matiere: "Informatique", note: 20, resultat: "Admis" },
  ];

  return (
    <div className="etudiant-container">
      <button className="etudiant-btn-back" onClick={() => navigate(-1)}>
        ← Retour
      </button>

      <h1>Résultats</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Matière</th>
            <th>Note</th>
            <th>Résultat</th>
          </tr>
        </thead>
        <tbody>
          {resultat.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.matiere}</td>
              <td>{r.note}</td>
              <td>{r.resultat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Resultat;
