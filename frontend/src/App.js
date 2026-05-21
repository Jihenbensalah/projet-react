import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./login/login";

import AdminPage from "./admin/AdminPage";
import AjouterEtudiant from "./admin/AjouterEtudiant";
import AjouterRattrapage from "./admin/AjouterRattrapage";
import AjouterEvenement from "./admin/AjouterEvenement";
import EtudiantPage from "./etudiant/EtudiantPage";
import ConsulterClasse from "./etudiant/ConsulterClasse";
import ConsulterNotes from "./etudiant/ConsulterNotes";
import Resultat from "./etudiant/Resultat";

function App() {
  return (
    <Router>
      <Routes>
      
        <Route path="/" element={<Login />} />

        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/ajouter-etudiant" element={<AjouterEtudiant />} />
        <Route path="/admin/ajouter-rattrapage" element={<AjouterRattrapage />} />
        <Route path="/admin/ajouter-evenement" element={<AjouterEvenement />} />

        <Route path="/etudiant" element={<EtudiantPage />} />
        <Route path="/etudiant/consulter-classe" element={<ConsulterClasse />} />
        <Route path="/etudiant/consulter-notes" element={<ConsulterNotes />} />
        <Route path="/etudiant/resultat" element={<Resultat />} />

        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
