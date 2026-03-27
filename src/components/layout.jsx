import { Children } from "react";
import { Link } from "react-router-dom";
export default function Layout() {
    return (
        <div>
            {/*HEADER */}

            <header claasName="bg-secondary p-3 mb- 4">
                <img src="toto" alt="LOGO" />

                <nav>
                    <Link to="/chauffeur">Chauffeur</Link>
                    <Link to="/bus">bus</Link>
                    <Link to="/passager">passager</Link>
                    <Link to="/billet"></Link>

                </nav>
            </header >

            {/* MAIN */}

             <main>{Children}</main>

            {/*FOOTER*/}
            <footer className="bg-secondary p -3 mt-4">
                <p>
                    &copy; 2026 - Simplon
                </p>
            </footer>

        </div>
    )
}  