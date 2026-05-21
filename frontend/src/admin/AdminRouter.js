import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminPage from "./AdminPage";
import AjouterEtudiant from "./AjouterEtudiant";
function AdminRouter() {
  return (
    <Routes>
      <Route path="/" element={<AdminPage />} />
      <Route path="ajouter-Etudiant" element={<AjouterEtudiant />} />
    </Routes>
  );
}

export default AdminRouter;
