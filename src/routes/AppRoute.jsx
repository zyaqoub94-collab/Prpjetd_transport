import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Chauffeur from "../pages/Chauffeur";
import Layout from "../components/Layout";

export default function AppRoute() {
  return (
    <BrowserRouter>
      <Layout> toto
        {/* <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chauffeur" element={<Chauffeur />} />
        </Routes> */}
      </Layout>
    </BrowserRouter>
  );
}