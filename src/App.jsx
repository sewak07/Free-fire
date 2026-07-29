import { Routes, Route } from 'react-router-dom';

import Home from "./pages/Home";
import Tournament from "./pages/Tournament";
import Rules from "./pages/Rules";
import Contact from "./pages/Contact";


export default function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "/tournament" element = {<Tournament />} />
      <Route path = "/rules" element = {<Rules />} />
      <Route path = "/contact" element = {<Contact />} />
    </Routes>
  );
}