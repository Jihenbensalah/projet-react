import React from "react";
import { Routes, Route } from "react-router-dom";

import EtudiantPage from "./EtudiantPage";
import ConsulterClasse from "./ConsulterClasse";
import ConsulterNotes from "./ConsulterNotes"; 
import Resultat from "./Resultat";


function EtudiantRouter() {
  return (
    <Routes>
      <Route path="/" element={<EtudiantPage />} />
      <Route path="/consulter-classe" element={<ConsulterClasse />} />
      <Route path="/consulter-notes" element={<ConsulterNotes />} />
      <Route path="/resultat" element={<Resultat />} />
    </Routes>
  );
}
