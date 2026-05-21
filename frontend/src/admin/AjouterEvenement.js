import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AjouterEvenement.css";

function AjouterEvenement() {
  const navigate = useNavigate();
  const [evenements, setEvenements] = useState([]);
  const [titre, setTitre] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/evenements")
      .then(res => setEvenements(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre || !date) return alert("Remplir tous les champs !");
    if (editingId !== null) {
      const res = await axios.put(`http://localhost:4000/api/evenements/${editingId}`, { titre, date });
      setEvenements(evenements.map(ev => ev.id === editingId ? res.data : ev));
      setEditingId(null);
    } else {
      const res = await axios.post("http://localhost:4000/api/evenements", { titre, date });
      setEvenements([...evenements, res.data]);
    }
    setTitre(""); setDate("");
  };

  const startEdit = (ev) => { setTitre(ev.titre); setDate(ev.date?.substring(0,10)); setEditingId(ev.id); };

  const deleteEvenement = async (id) => {
    if (window.confirm("Supprimer ?")) {
      await axios.delete(`http://localhost:4000/api/evenements/${id}`);
      setEvenements(evenements.filter(ev => ev.id !== id));
    }
  };

  return (
    <div className="aev-container">
      <button className="aev-btn-back" onClick={() => navigate(-1)}>← Retour</button>
      <h1>Gestion des Événements</h1>
      <div className="aev-form-card">
        <h2>{editingId !== null ? "Modifier un événement" : "Ajouter un événement"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="aev-input-group">
            <label>Titre</label>
            <input type="text" value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex: Conférence IA" />
          </div>
          <div className="aev-input-group">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="aev-form-actions">
            <button type="submit" className="aev-btn-primary">{editingId !== null ? "Modifier" : "Ajouter"}</button>
            {editingId !== null && (
              <button type="button" className="aev-btn-outline" onClick={() => { setTitre(""); setDate(""); setEditingId(null); }}>Annuler</button>
            )}
          </div>
        </form>
      </div>
      <div className="aev-table-card">
        <table>
          <thead><tr><th>ID</th><th>Titre</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {evenements.length === 0 && <tr><td colSpan="4" className="aev-empty">Aucun événement.</td></tr>}
            {evenements.map(ev => (
              <tr key={ev.id}>
                <td>{ev.id}</td><td>{ev.titre}</td><td>{ev.date?.substring(0,10)}</td>
                <td>
                  <button className="aev-btn-edit" onClick={() => startEdit(ev)}>✎ Modifier</button>
                  <button className="aev-btn-danger" onClick={() => deleteEvenement(ev.id)}>🗑 Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AjouterEvenement;