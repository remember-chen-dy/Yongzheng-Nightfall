import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import PersonDetail from "@/pages/PersonDetail";
import Relations from "@/pages/Relations";
import NightOfSuccession from "@/pages/NightOfSuccession";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/person/:id" element={<PersonDetail />} />
        <Route path="/relations" element={<Relations />} />
        <Route path="/night-of-succession" element={<NightOfSuccession />} />
      </Routes>
    </Router>
  );
}
