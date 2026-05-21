import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (!nom || !prenom || !role) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (role === "administrateur") {
      navigate("/admin");
    } else if (role === "etudiant") {
      navigate("/etudiant"); // ← ici redirection vers EtudiantPage.jsx
    } else {
      alert("Rôle invalide !");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Connexion</h2>
        <input type="text" placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input type="text" placeholder="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">-- Choisir un rôle --</option>
          <option value="administrateur">Administrateur</option>
          <option value="etudiant">Étudiant</option>
        </select>
        <button onClick={login}>Entrer</button>
      </div>
    </div>
  );
}

export default Login;
