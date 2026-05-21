import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AjouterEtudiant.css";

function AjouterEtudiant() {
  const navigate = useNavigate();
  const [etudiants, setEtudiants] = useState([]);
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [editingId, setEditingId] = useState(null);

  // جيب البيانات من DB
  useEffect(() => {
    axios.get("http://localhost:4000/api/students")
      .then(res => setEtudiants(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nom || !prenom) return alert("Remplir tous les champs !");

    if (editingId !== null) {
      const res = await axios.put(`http://localhost:4000/api/students/${editingId}`, { nom, prenom });
      setEtudiants(etudiants.map(et => et.id === editingId ? res.data : et));
      setEditingId(null);
    } else {
      const res = await axios.post("http://localhost:4000/api/students", { nom, prenom });
      setEtudiants([...etudiants, res.data]);
    }
    setNom(""); setPrenom("");
  };

  const startEdit = (et) => { setNom(et.nom); setPrenom(et.prenom); setEditingId(et.id); };

  const deleteEtudiant = async (id) => {
    if (window.confirm("Supprimer ?")) {
      await axios.delete(`http://localhost:4000/api/students/${id}`);
      setEtudiants(etudiants.filter(et => et.id !== id));
    }
  };

  return (
    <div className="ae-container">
      <button className="ae-btn-back" onClick={() => navigate("/admin")}>← Retour</button>
      <h1>Gestion des Étudiants</h1>
      <div className="ae-form-card">
        <h2>{editingId !== null ? "Modifier un étudiant" : "Ajouter un étudiant"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="ae-input-group">
            <label>Nom</label>
            <input type="text" value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" />
          </div>
          <div className="ae-input-group">
            <label>Prénom</label>
            <input type="text" value={prenom} onChange={e => setPrenom(e.target.value)} placeholder="Prénom" />
          </div>
          <div className="ae-form-actions">
            <button type="submit" className="ae-btn-primary">{editingId !== null ? "Modifier" : "Ajouter"}</button>
            {editingId !== null && (
              <button type="button" className="ae-btn-outline" onClick={() => { setNom(""); setPrenom(""); setEditingId(null); }}>Annuler</button>
            )}
          </div>
        </form>
      </div>
      <div className="ae-table-card">
        <table>
          <thead><tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Actions</th></tr></thead>
          <tbody>
            {etudiants.length === 0 && <tr><td colSpan="4" className="ae-empty">Aucun étudiant.</td></tr>}
            {etudiants.map(et => (
              <tr key={et.id}>
                <td>{et.id}</td><td>{et.nom}</td><td>{et.prenom}</td>
                <td>
                  <button className="ae-btn-edit" onClick={() => startEdit(et)}>✎ Modifier</button>
                  <button className="ae-btn-danger" onClick={() => deleteEtudiant(et.id)}>🗑 Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AjouterEtudiant;