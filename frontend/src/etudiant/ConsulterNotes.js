import React from "react";
import { useNavigate } from "react-router-dom";
import "./EtudiantPage.css"; // Assure-toi que ce CSS existe

function ConsulterNotes() {
  const navigate = useNavigate();

  // Exemple de données réelles
  const notes = [
    {
      matiere: "Math",
      devoirs: [
        { nom: "Devoir 1", note: 18 },
        { nom: "Devoir 2", note: 16 },
        { nom: "Devoir 3", note: 19 },
      ],
    },
    {
      matiere: "Développement Web",
      devoirs: [
        { nom: "Projet 1", note: 20 },
        { nom: "Projet 2", note: 17 },
      ],
    },
    {
      matiere: "Algorithmique",
      devoirs: [
        { nom: "Exercice 1", note: 15 },
        { nom: "Exercice 2", note: 14 },
        { nom: "Exercice 3", note: 16 },
      ],
    },
    {
      matiere: "Informatique Générale",
      devoirs: [
        { nom: "Devoir 1", note: 19 },
        { nom: "Devoir 2", note: 18 },
      ],
    },
  ];

  return (
    <div className="etudiant-container">
      <button className="etudiant-btn-back" onClick={() => navigate(-1)}>
        ← Retour
      </button>

      <h1>Mes Notes</h1>

      {notes.map((matiere, index) => (
        <div key={index} style={{ marginBottom: "40px" }}>
          <h2 style={{ color: "#b0006d" }}>{matiere.matiere}</h2>
          <table>
            <thead>
              <tr>
                <th>Devoir</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {matiere.devoirs.map((devoir, i) => (
                <tr key={i}>
                  <td>{devoir.nom}</td>
                  <td>{devoir.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default ConsulterNotes;
