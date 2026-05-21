import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AjouterRattrapage.css";

function AjouterRattrapage() {
  const navigate = useNavigate();
  const [rattrapages, setRattrapages] = useState([]);
  const [matiere, setMatiere] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:4000/api/rattrapages")
      .then(res => setRattrapages(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!matiere || !date) return alert("Remplir tous les champs !");
    if (editingId !== null) {
      const res = await axios.put(`http://localhost:4000/api/rattrapages/${editingId}`, { matiere, date });
      setRattrapages(rattrapages.map(r => r.id === editingId ? res.data : r));
      setEditingId(null);
    } else {
      const res = await axios.post("http://localhost:4000/api/rattrapages", { matiere, date });
      setRattrapages([...rattrapages, res.data]);
    }
    setMatiere(""); setDate("");
  };

  const startEdit = (r) => { setMatiere(r.matiere); setDate(r.date?.substring(0,10)); setEditingId(r.id); };

  const deleteRattrapage = async (id) => {
    if (window.confirm("Supprimer ?")) {
      await axios.delete(`http://localhost:4000/api/rattrapages/${id}`);
      setRattrapages(rattrapages.filter(r => r.id !== id));
    }
  };

  return (
    <div className="ar-container">
      <button className="ar-btn-back" onClick={() => navigate(-1)}>← Retour</button>
      <h1>Gestion des Rattrapages</h1>
      <div className="ar-form-card">
        <h2>{editingId !== null ? "Modifier un rattrapage" : "Ajouter un rattrapage"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="ar-input-group">
            <label>Matière</label>
            <input type="text" value={matiere} onChange={e => setMatiere(e.target.value)} placeholder="Ex: Développement Web" />
          </div>
          <div className="ar-input-group">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="ar-form-actions">
            <button type="submit" className="ar-btn-primary">{editingId !== null ? "Modifier" : "Ajouter"}</button>
            {editingId !== null && (
              <button type="button" className="ar-btn-outline" onClick={() => { setMatiere(""); setDate(""); setEditingId(null); }}>Annuler</button>
            )}
          </div>
        </form>
      </div>
      <div className="ar-table-card">
        <table>
          <thead><tr><th>ID</th><th>Matière</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {rattrapages.length === 0 && <tr><td colSpan="4" className="ar-empty">Aucun rattrapage.</td></tr>}
            {rattrapages.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td><td>{r.matiere}</td><td>{r.date?.substring(0,10)}</td>
                <td>
                  <button className="ar-btn-edit" onClick={() => startEdit(r)}>✎ Modifier</button>
                  <button className="ar-btn-danger" onClick={() => deleteRattrapage(r.id)}>🗑 Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AjouterRattrapage;