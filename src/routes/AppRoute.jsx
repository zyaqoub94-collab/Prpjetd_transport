import { BrowserRouter, Route, Routes } from "react-router-dom";
import Bus from "../pages/bus";
import Chauffeur from "../pages/chauffeur";
import Passager from "../pages/passager";
import Billet from "../pages/billet";
import Layout from "../components/Layout";
import Home from "../pages/Home";

export default function AppRoute() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bus" element={<bus />} />
          <Route path="/passager" element={<passager />} />
          <Route path="/chauffeur" element={<chauffeure/>} />
          <Route path="/billet" element={<billet />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}