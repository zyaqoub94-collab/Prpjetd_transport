import { Link } from "react-router-dom";
import logo from "../assets/hero.png";

export default function Layout({ Children }) {
    console.log(Children);
    
    return (
        <div className="containerLayout">
            {/*HEADER */}

            <header className="bg-secondary p-3 mb-4 d-flex justify-content-between align-items-center">
                <img className="logo" src={logo} alt="LOGO" />

                <nav className="d-flex gap-2">
                    <Link className="btn btn-success" to="/chauffeur">Chauffeur</Link>
                    <Link className="btn btn-success" to="/bus">bus</Link>
                    <Link className="btn btn-success" to="/passager">passager</Link>
                    <Link className="btn btn-success" to="/billet">billet</Link>

                </nav>
            </header >

            {/* MAIN */}

            <main>{Children}</main>

            {/*FOOTER*/}
            <footer className="bg-secondary p -3 mt-4 text-white">
                <p>
                    &copy; 2026 - Simplon
                </p>
            </footer>

        </div>
    );
}  